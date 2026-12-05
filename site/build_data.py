"""Build the static website's data from the checked Markdown study files."""
import html
import json
from pathlib import Path
import re
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
STUDY = ROOT / "study"
LINK = re.compile(r"\[([^\]]+)\]\(([^)]+)\)")
WARMUPS = {
    2: "Recall i, i², i³, and i⁴.",
    4: "Write the difference of squares, sum of cubes, and difference of cubes formulas.",
    7: "Write the discriminant formula and describe what its sign tells you.",
    10: "Sketch the linear, absolute-value, quadratic, cubic, square-root, and cube-root parent functions.",
}
DIRECTIONS = {
    0: "Simplify the expression.",
    2: "Simplify the expression. Give complex results in standard form.",
    4: "Factor completely.",
    5: "Find the quotient by long or synthetic division. Keep any remainder.",
    9: "Solve the equation and check each candidate in the original.",
    11: "Graph the inequality.",
}
FUNCTIONS = "Use f(x) = x² + 5x − 14, g(x) = x + 1, and h(x) = 15 − 2x²."


def plain(line):
    line = LINK.sub(r"\1", line)
    line = re.sub("</?code>", "", line)
    return html.unescape(line.replace("`", "").replace("**", ""))


def blocks(name):
    return re.split(r"^## (.+)\n", (STUDY / name).read_text(), flags=re.M)


def sections(name):
    _, *parts = blocks(name)
    return list(zip(parts[::2], parts[1::2]))


def span(value):
    result = set()
    for start, end in re.findall(r"(?<![\w.])(\d+)(?:[–-](\d+))?", value):
        result.update(range(int(start), int(end or start) + 1))
    return sorted(result)


def from_study(href):
    return href.removeprefix("../") if href.startswith("../") else f"study/{href}"


def find_page(number, start):
    if number in {15, 16, 17, 36, 37, 38, 39, 52, 53, 59, 60, 61, 64, 65, 74, 75, 76, 89, 90}:
        return start + 1
    return start


topics, all_practice = [], []
guide = "sources/Algebra%202%20Mid-Year%20Study%20Guide.pdf"
for index, ((title, lesson), (_, question_text), (_, practice_text)) in enumerate(zip(
    sections("lessons.md"), sections("questions.md"), sections("practice.md"), strict=True
)):
    first_page = int(re.search(r"#page=(\d+)", question_text)[1])
    questions = []
    for number, body in re.findall(r"^\| (\d+) \| (.*?) \|$", question_text, re.M):
        value = int(number)
        questions.append({
            "id": value,
            "text": plain(body),
            "page": find_page(value, first_page),
            "directions": ("Choose an appropriate method. Simplify all irrational and complex solutions."
                           if 57 <= value <= 60 else DIRECTIONS.get(index, "")),
        })
    practice = []
    for key, refs, prompt in re.findall(r"^- \*\*(P\d+) · (.*?)\*\* (.+)$", practice_text, re.M):
        answer = re.search(rf"^- \*\*{key}\*\* (.+)$", practice_text, re.M)
        if not answer:
            raise ValueError(f"{key} has no answer check")
        item = {"id": key, "questions": span(refs), "prompt": plain(prompt), "answer": plain(answer[1])}
        practice.append(item)
        all_practice.append(item)
    videos, references, explanations = [], [], []
    for line in lesson.strip().splitlines():
        if line.startswith("- Class"):
            references.extend({"name": name, "url": from_study(url)} for name, url in LINK.findall(line))
        elif line.startswith("- "):
            links = LINK.findall(line)
            if links:
                cue = line[2:].split("[", 1)[0].strip().replace("**", "")
                if line.endswith("· The Organic Chemistry Tutor"):
                    cue += " The Organic Chemistry Tutor."
                videos.append({"cue": cue, "links": [{"name": name, "url": url} for name, url in links]})
        elif line:
            explanations.append(plain(line))
    topics.append({
        "title": title,
        "originalTitle": sections("questions.md")[index][0].split(" · ", 1)[-1],
        "questions": questions,
        "practice": [item["id"] for item in practice],
        "explanations": explanations,
        "videos": videos,
        "references": references,
        "warmup": WARMUPS.get(index, ""),
        "context": FUNCTIONS if index == 12 else "",
    })

sources = []
local_sources = {}
source_text = (STUDY / "sources.md").read_text()
for key, href, title, role, extent, original in re.findall(
    r"^\| \[`([^\x60]+)`\]\(([^)]+)\) \| (.*?) \| (.*?) \| (.*?) \| \[Original\]\(([^)]+)\) \|$",
    source_text,
    re.M,
):
    sources.append({
        "id": key, "title": title, "role": role, "extent": extent,
        "original": "", "pages": [],
    })
    normalized = STUDY / href.partition("#")[0]
    if normalized.is_file() and (STUDY / unquote(original)).is_file():
        document = normalized.read_text()
        body = document.split(f"\n## {key}\n", 1)[1].split("\n## ", 1)[0]
        pages = re.findall(r"^### (.*?)\n\n````text\n([\s\S]*?)\n````", body, re.M)
        if not pages:
            raise ValueError(f"No indexed pages for {key} in {normalized}")
        local_sources[key] = {"original": from_study(original), "pages": pages}

assert len(topics) == 13 and sum(len(topic["questions"]) for topic in topics) == 86
assert len(sources) == 70 and len(all_practice) == 45
data = {"topics": topics, "practice": all_practice, "sources": sources, "guide": "", "hasOriginals": False}
Path(__file__).with_name("data.js").write_text(
    "/* Generated by build_data.py from study/*.md. */\nwindow.studyData = " +
    json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
)

local_index = Path(__file__).with_name("local-source-text.js")
if len(local_sources) == len(sources):
    local_index.write_text(
        "/* Generated for local use from the original class materials. */\n"
        "(() => {\n  const records = " + json.dumps(local_sources, ensure_ascii=False, indent=2) + ";\n"
        "  const data = window.studyData;\n"
        "  for (const source of data.sources) Object.assign(source, records[source.id]);\n"
        "  data.guide = " + json.dumps(guide) + ";\n"
        "  data.hasOriginals = true;\n})();\n"
    )
else:
    # A checkout with teaching metadata alone must not advertise a stale local library.
    local_index.unlink(missing_ok=True)
