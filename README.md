# Student Grade Calculator

A simple, responsive student grade calculator built with React, Next.js, JavaScript and CSS.

## Features
- Enter a student's name, subject names and marks.
- Add or remove subjects.
- Calculate total marks, average and percentage.
- Automatically assign a grade and Pass/Fail status.
- Reject blank, negative and above-100 marks.
- Show a class average and a list of students entered.
- Keep class records in the browser using localStorage.

## Grading scale used
This project uses a simple demonstration scale because the project brief does not specify grade boundaries:

| Percentage | Grade |
|---|---|
| 80–100 | A |
| 70–79 | B |
| 60–69 | C |
| 50–59 | D |
| Below 50 | F |

Pass mark: 50%.

## Run the project
1. Install Node.js (version 18 or later).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000` in your browser.

## How it works
- `app/page.js` contains the React interface, form validation, class list and class-average calculation.
- `app/api/calculate/route.js` is a Next.js API route that runs on the Node.js server. It validates the submitted marks and calculates the student's result.
- `app/globals.css` contains the responsive styling.
- Student records are saved in the browser with localStorage. This is suitable for a simple demonstration; it is not a shared database.

## Deploy
Push the project to GitHub, import the repository into Vercel, and deploy using the default Next.js settings.
