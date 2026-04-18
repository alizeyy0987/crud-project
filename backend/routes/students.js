const express = require("express");
const router = express.Router();

// array (database ki jagah)
let students = [
  { id: 1, name: "Ali", age: 18, course: "Web Dev" },
  { id: 2, name: "Sara", age: 19, course: "Graphic Design" }
];

// ✅ GET - all students
router.get("/", (_req, res) => {
  res.json(students);
});

// ✅ POST - add student
router.post("/", (req, res) => {
  const { name, age, course } = req.body;

  const newStudent = {
    id: Date.now(),
    name,
    age,
    course
  };

  students.push(newStudent);
  res.json(newStudent);
});


router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const studentIndex = students.findIndex(s => s.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({ message: "Student not found" });
  }

  students[studentIndex] = {
    ...students[studentIndex],
    ...req.body
  };

  res.json(students[studentIndex]);
});


router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  students = students.filter(s => s.id !== id);

  res.json({ message: "Student deleted" });
});

module.exports = router;