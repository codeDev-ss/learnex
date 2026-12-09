# Learnex.io

A free personal learning-path generator. Pick a topic and get a four-stage path (Beginner, Foundations, Intermediate, Advanced) with targeted video links, quizzes, practice exercises and hands-on projects.

**What is inside**
- 33 topics across Mathematics (arithmetic to advanced calculus), Computer Science, Physics, Chemistry and Biology
- Separate pages for each subject, learning path, quiz, exercises and project
- Any other topic you type gets a custom path
- Progress and best quiz scores are saved in your own browser
- Light and dark themes

**Built with** plain HTML, CSS and JavaScript. No installs needed.

## Run it locally
Double-click `index.html`.

## Files
| File | What it does |
| --- | --- |
| `index.html` | Page shell (menu, footer, loads the scripts) |
| `style.css` | Colours, gradients, buttons and animations |
| `app.js` | The pages and the page-switching logic |
| `data.js` | Subjects and the video channels / resource links for each |
| `data-math.js`, `data-cs.js`, `data-science.js` | The topics: paths, quizzes, exercises, projects |

## Add your own topic
Copy any `T({ ... })` block in a data file, change its `id`, `t` (title) and content, and it appears on the site.
