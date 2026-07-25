# Placement-Tracker







\# Placement Tracker



A full-stack web app to help students track and improve their placement readiness — combining resume scoring and mock interview practice into a single readiness score.



\## Features

\- User authentication (signup/login with JWT)

\- Resume upload (PDF/TXT) with automated scoring and feedback

\- Text-based mock interview practice with instant feedback

\- Combined "Placement Readiness" score on a personal dashboard



\## Tech Stack

\*\*Frontend:\*\* React (Vite), React Router, Axios

\*\*Backend:\*\* Node.js, Express, Sequelize, SQLite

\*\*Auth:\*\* JWT (JSON Web Tokens), bcrypt for password hashing



\## How Scoring Works

The resume and interview scorers are rule-based heuristic engines — they check resume structure (sections, action verbs, measurable achievements) and interview answer quality (length, relevance, filler words). They run fully offline with no external API or cost.



\## Project Structure



placement-tracker/

├── backend/ # Express API, SQLite database, scoring logic

└── frontend/ # React app (Vite)



\## Setup



\### Backend



cd backend

npm install

npm start



Runs on http://localhost:5000



\### Frontend



cd frontend

npm install

npm run dev



Runs on http://localhost:5173



\## Author

Prajna — B.E. Computer Science \& Engineering, KVG College of Engineering



