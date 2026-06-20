# Quiz Game

A lightweight, browser-based quiz game with Tamil questions. This project is a simple HTML/CSS/JavaScript app that displays multiple-choice questions, tracks the score, shows progress, and presents a result screen at the end. The UI, theme, and styling are preserved from the original design.

**Features**
- Start the quiz using the `Start Quiz` button.
- Questions and answers generated dynamically from a JavaScript array.
- Correct and incorrect answers are highlighted after selection.
- Score updates live and displays as `Score: X / Total`.
- Progress bar visually represents quiz progress.
- Next question loads automatically after 1 second.
- Result screen appears at the end with a summary and localized Tamil messages.
- Restart button resets the quiz.

**Files**
- `index.html` — main HTML file; contains the UI structure.
- `style.css` — project styles; theme and layout are preserved.
- `script.js` — quiz logic and interaction (ES6, fixed and functional).

**Quick Start (open in browser)**
- The easiest way to run the project is to open `index.html` in your browser.

**Serve locally (recommended for consistent behavior)**
- From the project folder, run a simple HTTP server, for example:

```
# Python 3
python -m http.server 8000

# then open http://localhost:8000 in your browser
```

**How to play**
- Click the `Start Quiz` button.
- Select an answer for each question; the correct answer will be highlighted in the theme color and incorrect answers will be shown in the error style.
- The score updates instantly. After a short delay the next question appears automatically.
- After the final question, the result screen shows your final score and a message.
- Click `Restart Quiz` to play again.

**Notes & Troubleshooting**
- Tamil questions are included as-is and should display correctly if the page charset is `UTF-8` (the HTML includes this).
- If answer buttons do not appear, ensure `script.js` is loaded and there are no console errors in the browser DevTools.
- If the progress bar appears too large, ensure `style.css` is the file present in the project root.

**Contributing**
- This project is intentionally small. If you want to improve it (add new questions, timers, or persistence), please keep the existing UI/design consistent.

**License**
- Use freely for personal or educational purposes.

---

If you want, I can also: add a test question file, generate a JSON import for new questions, or add keyboard navigation support.