# AI Student Productivity Assistant (Demo Mode)

No API key, no payment, no outside packages. Results are simulated by simple rules, not AI.

## Run on Windows with VS Code
1. Install Node.js (LTS) from https://nodejs.org, then restart VS Code.
2. Right-click the ZIP, choose Extract All.
3. VS Code: File > Open Folder. Pick the folder that directly contains package.json.
4. Terminal > New Terminal. In the dropdown beside +, Command Prompt is the easiest choice.
5. Run `npm install`, then `npm start`.
6. Open http://localhost:3000. Press Ctrl+C to stop.

If PowerShell blocks scripts, use `npm.cmd install` and `npm.cmd start`.

## Demonstration script
1. Home page: introduce the app, click "Open dashboard".
2. Lecture summarizer: "Use sample notes", then "Summarize notes".
3. MCQ generator: "Use sample notes", "Generate questions", open "Show answer".
4. Study planner: 14 hours; "Databases" due in 2 days, "Statistics" due in 6 days.
5. Assignment outline: "The impact of social media on student learning".
6. Error handling: submit an empty notes box.

## Limits of Demo Mode
- Summaries pick sentences from your notes. Definitions come from sentences like "X is ...".
- Questions are fill-in-the-blank and need detailed notes in English.
- The outline is a general template for any topic.


## Project Screenshots

### 1. Dashboard
![Dashboard](screenshots/dashboard.jpg)

### 2. Notes Summarizer
![Summarizer 1](screenshots/summarizer%201.jpg)
![Sum 2](screenshots/sum%202.jpg)

### 3. Study Planner
![Planner 1](screenshots/planner%201.jpg)
![Planner 2](screenshots/planer%202.jpg)

### 4. MCQ Generator
![MCQ 1](screenshots/mcq%201.jpg)
![MCQ 2](screenshots/mcq%202.jpg)

### 5. Assignment Outline
![Assignment Outline 1](screenshots/assignment%20outline%201.jpg)
![Outline 2](screenshots/outline%20%202.jpg)