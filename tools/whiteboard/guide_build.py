"""Rebuild the assigned-guide whiteboards from the same steps used by the website."""

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import time
import wave

from build import MEDIA, RATE, SITE, STEP_HOLD_SECONDS, SENTENCE_HOLD_SECONDS, pace_take
from image_playback import export_images
from narration import MODEL, VOICE, api_key, narrate

ROOT = SITE.parent
FPS = 15
MANIFEST = MEDIA / "guide-cues.js"
PREFIX = "window.guideRecordings = "


def read_lessons():
    # Execute the local, authored data files with the same namespace as the browser.
    script = """
    global.window = {guideLessons: {}};
    require('./site/data.js');
    for (const path of process.argv.slice(1)) require('./' + path);
    console.log(JSON.stringify({lessons: window.guideLessons, topics: window.studyData.topics}));
    """
    files = sorted(str(path.relative_to(ROOT)) for path in SITE.glob("guide-[0-9]*.js"))
    data = json.loads(subprocess.check_output(["node", "-e", script, *files], cwd=ROOT))
    return {int(k): v for k, v in data["lessons"].items()}, data["topics"]


def read_review_lessons():
    script = """
    global.window = {};
    for (const path of process.argv.slice(1)) require('./' + path);
    console.log(JSON.stringify(window.reviewLessons));
    """
    files = sorted(str(path.relative_to(ROOT)) for path in SITE.glob("review-[0-9]*.js"))
    lessons = json.loads(subprocess.check_output(["node", "-e", script, *files], cwd=ROOT))
    return {lesson["id"]: lesson for lesson in lessons}


def recording(script, key):
    for attempt in range(4):
        try:
            return narrate(script, key)
        except Exception as error:
            if attempt == 3 or any(
                token in str(error).lower()
                for token in ("invalid_api_key", "insufficient_quota", "unauthorized")
            ):
                raise
            time.sleep(2**attempt)


def record_lesson(lesson, key):
    return [recording(step[1], key) for step in lesson["steps"]]


def build_lesson(n, lesson, key, folder):
    from guide_frames import chapter_images
    from guide_plots import plot_for

    takes = record_lesson(lesson, key)
    chapters, images = [], {}
    total = 0
    audio = folder / "voice.wav"
    review = "concepts" in lesson
    stem = f"review-{n}" if review else f"guide-{n}"
    with wave.open(str(audio), "wb") as track:
        track.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        for i, ((title, _, *lines), (pcm, transcript)) in enumerate(zip(lesson["steps"], takes)):
            lead = 4
            length = (len(pcm) // 2 * FPS + RATE - 1) // RATE + lead + 10
            start = (total + lead) / FPS
            cue, paced, pcm, holds = pace_take(transcript, pcm, start, FPS)
            chapters.append({"title": title, "start": round(total / FPS, 3), "cues": [paced]})
            frames, still = chapter_images(n, lesson, i, cue, length, FPS, folder)
            for offset, path in frames.items():
                delay = sum(hold for frame, hold in holds.items() if lead + frame <= offset)
                images[total + offset + delay] = path
            length += sum(holds.values()) + STEP_HOLD_SECONDS * FPS
            if i == 0:
                still.save(folder / f"{stem}-poster.png")
            silence = bytes(2 * lead * (RATE // FPS))
            track.writeframes(
                silence + pcm + bytes(2 * length * (RATE // FPS) - len(pcm) - len(silence))
            )
            total += length
    ordered = sorted(images.items())
    # The concat demuxer repeats held frames without streaming hundreds of identical RGB images.
    listing = ["ffconcat version 1.0"]
    for (frame, path), end in zip(ordered, [f for f, _ in ordered[1:]] + [total - 1]):
        listing.extend(
            [f"file '{path.name}'", f"option framerate {FPS}", f"duration {(end-frame)/FPS:.8f}"]
        )
    listing.extend([f"file '{ordered[-1][1].name}'", f"option framerate {FPS}"])
    (folder / "frames.txt").write_text("\n".join(listing) + "\n")
    subprocess.run(
        [
            "ffmpeg",
            "-hide_banner",
            "-loglevel",
            "error",
            "-y",
            "-f",
            "concat",
            "-safe",
            "0",
            "-i",
            str(folder / "frames.txt"),
            "-i",
            str(audio),
            "-c:v",
            "libx264",
            "-threads",
            "2",
            "-vf",
            f"fps={FPS},trim=end_frame={total}",
            "-preset",
            "veryfast",
            "-crf",
            "18",
            "-pix_fmt",
            "yuv420p",
            "-fps_mode",
            "cfr",
            "-c:a",
            "aac",
            "-b:a",
            "96k",
            "-movflags",
            "+faststart",
            str(folder / f"{stem}.mp4"),
        ],
        check=True,
    )
    probe = json.loads(
        subprocess.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "stream=codec_type,duration,nb_frames",
                "-of",
                "json",
                str(folder / f"{stem}.mp4"),
            ]
        )
    )
    video, audio = probe["streams"]
    if (
        int(video["nb_frames"]) != total
        or abs(float(video["duration"]) - float(audio["duration"])) > 1 / FPS
    ):
        raise ValueError(f"Video and narration duration differ: expected {total} frames, got {probe}")
    plot = None if review else plot_for(n, len(lesson["steps"]) - 1, len(lesson["steps"]))
    names = [f"{stem}.mp4", f"{stem}-poster.png"]
    if plot:
        plot.save(folder / f"{stem}-graph.png")
        names.append(f"{stem}-graph.png")
    export_images(folder / f"{stem}.mp4", MEDIA)
    for name in names:
        (folder / name).replace(MEDIA / name)
    return chapters


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("questions", type=int, nargs="*")
    parser.add_argument("--jobs", type=int, default=3)
    parser.add_argument("--force", action="store_true")
    parser.add_argument("--review", action="store_true", help="Build the concept-review course")
    args = parser.parse_args()
    source = read_review_lessons() if args.review else read_lessons()[0]
    prefix = "window.reviewRecordings = " if args.review else PREFIX
    manifest_path = MEDIA / "review-cues.js" if args.review else MANIFEST
    stem = "review" if args.review else "guide"
    selected = args.questions or sorted(source)
    manifest = (
        json.loads(manifest_path.read_text().removeprefix(prefix).strip().removesuffix(";"))
        if manifest_path.exists()
        else {}
    )
    key = api_key()

    def render(n):
        digest = hashlib.sha256(
            json.dumps([MODEL, VOICE, SENTENCE_HOLD_SECONDS, STEP_HOLD_SECONDS, source[n]], sort_keys=True).encode()
        ).hexdigest()
        previous = manifest.get(str(n), {})
        if (
            not args.force
            and previous.get("revision") == digest
            and (MEDIA / f"{stem}-{n}.mp4").is_file()
            and (MEDIA / f"{stem}-{n}-poster.png").is_file()
            and (MEDIA / f"{stem}-{n}-pictures/timing.js").is_file()
        ):
            return n, None
        with tempfile.TemporaryDirectory(dir=ROOT / "tools") as folder:
            chapters = build_lesson(n, source[n], key, Path(folder))
        return n, {"revision": digest, "chapters": chapters}

    errors = []
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        jobs = {pool.submit(render, n): n for n in selected}
        for job in as_completed(jobs):
            try:
                n, item = job.result()
            except Exception as exc:
                print(f"Q{jobs[job]} failed: {exc}", flush=True)
                errors.append(jobs[job])
                continue
            if item:
                manifest[str(n)] = item
                with tempfile.NamedTemporaryFile("w", dir=MEDIA, delete=False) as out:
                    out.write(
                        prefix + json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + ";\n"
                    )
                os.chmod(out.name, 0o644)
                os.replace(out.name, manifest_path)
                print(f'Q{n} exported ({len(item["chapters"])} chapters)', flush=True)
    if errors:
        raise SystemExit(f"Check and retry questions {errors}")


if __name__ == "__main__":
    main()
