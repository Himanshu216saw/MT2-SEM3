import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

const students = [
  { id: 1, name: "Aarav Mehta", department: "CSE", city: "Delhi", marks: 78, attendance: 85 },
  { id: 2, name: "Neha Singh", department: "IT", city: "Noida", marks: 91, attendance: 92 },
  { id: 3, name: "Rohan Gupta", department: "CSE", city: "Gurugram", marks: 54, attendance: 60 },
];

const findStudent = (id) => students.find((student) => student.id === Number(id));
const isValidMarks = (marks) =>
  typeof marks === "number" && Number.isFinite(marks) && marks >= 0 && marks <= 100;
const notFound = (res) => res.status(404).json({ message: "Student not found" });

app.get("/", (req, res) => {
  res.status(200).send("<h1>Welcome to the CSE Department</h1>");
});

app.get("/about", (req, res) => {
  res.status(200).send("<h1>ABC College</h1><p>Office timings: 9 AM to 5 PM</p>");
});

app.get("/students", (req, res) => res.status(200).json(students));

app.get("/students/count", (req, res) => res.status(200).json({ total: students.length }));

app.get("/students/:id", (req, res) => {
  const student = findStudent(req.params.id);
  if (!student) return notFound(res);
  res.status(200).json(student);
});

app.post("/students", (req, res) => {
  const body = req.body;
  const fields = ["id", "name", "department", "city", "marks", "attendance"];
  const missing = fields.some(
    (field) =>
      body?.[field] === undefined ||
      body[field] === null ||
      (typeof body[field] === "string" && body[field].trim() === ""),
  );

  if (missing) return res.status(400).json({ message: "All fields are required" });
  if (!Number.isInteger(body.id) || body.id < 1)
    return res.status(400).json({ message: "Student id must be a positive integer" });
  if (!isValidMarks(body.marks))
    return res.status(400).json({ message: "Marks must be a number from 0 to 100" });
  if (typeof body.attendance !== "number" || !Number.isFinite(body.attendance))
    return res.status(400).json({ message: "Attendance must be a number" });
  if (fields.slice(1, 4).some((field) => typeof body[field] !== "string"))
    return res.status(400).json({ message: "Name, department, and city must be text" });
  if (findStudent(body.id))
    return res.status(409).json({ message: "Student id already exists" });

  const { id, name, department, city, marks, attendance } = body;
  const student = { id, name: name.trim(), department: department.trim(), city: city.trim(), marks, attendance };
  students.push(student);
  res.status(201).json({ message: "Student added successfully", student });
});

app.put("/students/:id", (req, res) => {
  const student = findStudent(req.params.id);
  if (!student) return notFound(res);
  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body))
    return res.status(400).json({ message: "Request body must be a JSON object" });

  const allowedFields = ["name", "department", "city", "marks", "attendance"];
  const updates = Object.fromEntries(
    allowedFields
      .filter((field) => req.body[field] !== undefined)
      .map((field) => [field, req.body[field]]),
  );

  if (updates.marks !== undefined && !isValidMarks(updates.marks))
    return res.status(400).json({ message: "Marks must be a number from 0 to 100" });
  if (updates.attendance !== undefined &&
      (typeof updates.attendance !== "number" || !Number.isFinite(updates.attendance)))
    return res.status(400).json({ message: "Attendance must be a number" });
  if (["name", "department", "city"].some(
    (field) => updates[field] !== undefined &&
      (typeof updates[field] !== "string" || updates[field].trim() === ""),
  ))
    return res.status(400).json({ message: "Name, department, and city must be non-empty text" });

  for (const field of ["name", "department", "city"]) {
    if (updates[field] !== undefined) updates[field] = updates[field].trim();
  }

  Object.assign(student, updates);
  res.status(200).json({ message: "Student updated successfully", student });
});

app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((student) => student.id === Number(req.params.id));
  if (index === -1) return notFound(res);

  const [student] = students.splice(index, 1);
  res.status(200).json({ message: "Student deleted successfully", student });
});

app.use((req, res) => res.status(404).json({ message: "Route not found" }));

app.use((err, req, res, next) => {
  if (err?.type === "entity.parse.failed")
    return res.status(400).json({ message: "Invalid JSON in request body" });

  console.error(err);
  res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => console.log(`Express Server running at http://localhost:${PORT}`));
