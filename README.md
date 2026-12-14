# Notes App

A full stack notes application where you can create, edit and delete notes. Notes are stored in MongoDB, so they stay saved even after the server restarts.

![Notes App screenshot](screenshot.png)

## Tech Stack

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas with Mongoose
- **API:** REST (GET, POST, PUT, DELETE)

## Features

- Add a note with a title and content
- Edit an existing note
- Delete a note (with confirmation)
- Data saved in a cloud database

## Project Structure

```
notes-app/
├── client/            React frontend
└── server/            Express backend
    ├── models/        Mongoose schema
    ├── routes/        API routes
    └── index.js       Server entry point
```

## API Endpoints

| Method | Endpoint         | Description       |
|--------|------------------|-------------------|
| GET    | /api/notes       | Get all notes     |
| POST   | /api/notes       | Create a note     |
| PUT    | /api/notes/:id   | Update a note     |
| DELETE | /api/notes/:id   | Delete a note     |

## How to Run Locally

### 1. Backend

```bash
cd server
npm install
```

Create a file named `.env` inside the `server` folder (see `.env.example`) and add your MongoDB connection string:

```
MONGO_URI=your_mongodb_connection_string_here
```

Then start the server:

```bash
node --watch index.js
```

### 2. Frontend (in a second terminal)

```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## What I Learned

- Building a REST API with Express and connecting it to MongoDB using Mongoose
- Keeping secrets out of GitHub with environment variables
- React state, effects, controlled forms and conditional rendering
- Connecting a frontend to a backend with fetch and CORS