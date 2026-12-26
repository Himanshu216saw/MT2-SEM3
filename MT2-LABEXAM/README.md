# MT2 Lab Examination - Set E

Student Record Management Application for the MT2 lab examination.

## Requirements

- Node.js and npm
- MongoDB and `mongosh` for Part B

## Part A: Express REST API

Part A uses an in-memory JavaScript array; it does not connect to MongoDB. From this folder, install
dependencies and start the server:

```powershell
npm install
node expressApp.js
```

The server listens at `http://localhost:4000`. Student changes are lost when the server stops.

| Method | URL | Purpose |
| --- | --- | --- |
| GET | `/` | Department welcome message (HTML) |
| GET | `/about` | College and office timings (HTML) |
| GET | `/students` | List all students |
| GET | `/students/count` | Return the number of students |
| GET | `/students/:id` | Find one student |
| POST | `/students` | Add a student |
| PUT | `/students/:id` | Update a student's details |
| DELETE | `/students/:id` | Delete a student |

Example POST body:

```json
{
  "id": 4,
  "name": "Tanya Arora",
  "department": "IT",
  "city": "Delhi",
  "marks": 73,
  "attendance": 81
}
```

Use Postman (Body > raw > JSON) to test POST, PUT, and DELETE. POST returns `201` when successful,
`400` for missing fields or invalid marks, and `409` for a duplicate ID. Missing students and unknown
routes return `404`.

## Part B: MongoDB queries

Start MongoDB and open `mongosh` from this folder. Run:

```javascript
load("students.mongodb.js")
```

The script creates the `collegeDB` sample data and runs Q5-Q9. Run the setup block only once; rerunning
it inserts the sample records again. Part B is independent of the in-memory Express API.

## Screenshots

Save genuine screenshots of the server, browser pages, Postman requests/responses, and MongoDB query
output in the `screenshots` folder.
