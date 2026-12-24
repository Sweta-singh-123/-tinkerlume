# Tinkerlume

Interactive learning templates with Kiro, the lantern tutor.

Open `index.html` in a browser. No install or build step.

| Folder | Contents |
|---|---|
| `templates/` | One HTML page per template |
| `data/` | Content for each template. Edit these to change subject |
| `shared/css/` | Theme, components, animations |
| `shared/js/` | Tutor, UI shell, activity engine, activity types, one script per page |
| `assets/` | Original artwork |

All 13 templates are built, plus a start flow (`templates/home.html`) and a full lesson (`templates/lesson.html`).

## Java course
`index.html` lists the Java topics; `templates.html` lists every reusable template.
`templates/course.html?c=java` has 37 lessons in `data/java.js`, `data/java-more.js` and `data/java-play.js`. Screens that teach: explain,
watch (code that runs), cards. Questions: run (predict or drag blocks), slider, choice, truefalse, blank,
order, match, dragdrop, mistake. `shared/js/java-mini.js` runs the beginner Java shown in lessons; it is not
a full Java compiler. Other languages are marked "Soon" in onboarding.

## Changing subject
Edit the matching file in `data/`. Course and lesson names are in `data/catalog.js`.
Each round has a `type` (choice, truefalse, dragdrop, match, blank, order, mistake), so rounds can be mixed in any lesson.
Add `exam: true` for skill-check rules: no hints and no retry until review.

## Starting flow and themes
`templates/start.html` is the landing page; it leads into the one-question-per-screen onboarding (`data/onboarding.js`). Colour themes are in `shared/css/flow.css` and `shared/js/theme.js`.
