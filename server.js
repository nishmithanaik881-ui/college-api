const express = require("express");
const app = express();
app.use(express.json());

// Sample database (array)
let students = [
  { id: 1, name: "Rahul", age: 20, course: "BCA" },
  { id: 2, name: "Anita", age: 21, course: "BSc" }
];

// GET all students
app.get("/students", (req, res) => {
  res.status(200).json(students);
});

// GET single student
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.status(200).json(student);
});

// POST - Add new student
app.post("/students", (req, res) => {
  const { name, age, course } = req.body;

  // Validation
  if (!name || !age || !course) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newStudent = {
    id: students.length + 1,
    name,
    age,
    course
  };

  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });
});

// PUT - Update student
app.put("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  const { name, age, course } = req.body;

  if (!name || !age || !course) {
    return res.status(400).json({ message: "All fields are required" });
  }

  student.name = name;
  student.age = age;
  student.course = course;

  res.status(200).json({
    message: "Student updated successfully",
    student
  });
});

// DELETE student
app.delete("/students/:id", (req, res) => {
  const studentIndex = students.findIndex(s => s.id == req.params.id);

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students.splice(studentIndex, 1);

  res.status(200).json({ message: "Student deleted successfully" });
});

// Error handling
app.use((err, req, res, next) => {
  res.status(500).json({
    message: "Internal Server Error",
    error: err.message
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});