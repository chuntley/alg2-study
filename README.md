# Algebra II mid-year review

Visit the [Algebra II tutor on GitHub Pages](https://chuntley.github.io/alg2-study/), or open [index.html](index.html) directly from this folder for offline study.

Start in **Review** for 13 concept lessons covering 34 skills. Choose a visible skill above the whiteboard to jump to its first teaching step, read the worked steps, or use **Videos to watch** for an external explanation. Each lesson has fresh practice and links to selected study-guide questions. Use **Full screen** on an animation to enlarge it. Review remembers your lesson and chapter in this browser.

Choose **Study guide** in the left navigation to browse all assigned questions or search by question number. The **Get unstuck** panel offers hints, worked examples and links to relevant video segments. **Try a similar problem** generates another question with the same skill and keeps the answer check hidden until requested. Reviewed questions and the last question are saved in the browser used to open the site.

**Assigned material** is questions 1–78 and 83–90, plus the short recall prompts in those sections. The function division problem printed as a second #85 appears as #87.

The study content, practice generator, and narrated whiteboard videos run locally. External video links need an internet connection. The tutor uses written hints and math templates. Browser saves are tied to where you open the site, so use the same browser and address each session.

## Local server

To serve the same site at a stable localhost address, run this from the project folder:

```sh
python3 tools/serve.py 8000
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) while it runs. Direct-file and localhost browser saves are independent.

## Rebuild the whiteboard videos

The 13 concept videos are separate from the 86 question videos. Edit the concept lessons in `site/review-1-5.js`, `site/review-6-10.js`, or `site/review-11-13.js` and run `python3 tools/whiteboard/guide_build.py --review`. Add lesson numbers to build a subset. Each concept’s external video links and viewing cues are in `site/review-videos.js`.

Every browser uses the same whiteboard player. It synchronizes the narration with image frames exported from each MP4 at five frames per second. The whiteboard builders regenerate these assets alongside the videos. Run `python3 tools/whiteboard/image_playback.py` to regenerate the image and audio tracks from existing recordings.

All 86 assigned questions have chaptered, locally playable MP4s. For the 82 guide lessons, edit the question in `site/guide-2-39.js`, `site/guide-40-69.js`, or `site/guide-70-90.js`. The same steps supply the written solution, handwritten board, and narration. Run `python3 tools/whiteboard/guide_build.py 56 57` to rebuild selected questions, or omit the question numbers to update all changed lessons. Pass `--force` after editing the shared renderer. This build reads the site data using Node.js. Only the build needs the narration credential.

For the four individually animated lessons, edit `tools/whiteboard/lesson.py` for radicals (#1), `tools/whiteboard/absolute50.py` for absolute value equations (#50), `tools/whiteboard/cubic62.py` for polynomial equations (#62), or `tools/whiteboard/inequality77.py` for graphing (#77). The build uses Python with Pillow and websockets (15 or newer), FFmpeg, and an OpenAI API key in `config/openai-api-key.txt` or `OPENAI_API_KEY`. Run `python3 tools/whiteboard/build.py` for #1, `python3 tools/whiteboard/absolute50.py` for #50, `python3 tools/whiteboard/cubic62.py` for #62, or `python3 tools/whiteboard/graph77.py` for #77 to render the board, Marin narration, captions, and poster. Previously recorded passages are cached outside the project for reuse.

## Course materials

[Question index](study/questions.md) · [Lesson and video map](study/lessons.md) · [Classroom alignment review](study/classroom-alignment.md) · [Practice bank](study/practice.md) · [Source index](study/sources.md)

After editing those study files, run `python3 site/build_data.py` to refresh the website data.
