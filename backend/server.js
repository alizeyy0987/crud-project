const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let students = [];

// GET
app.get("/students", (_req, res) => {
  res.json(students);
});

// POST
app.post("/students", (req, res) => {
  const student = { id: Date.now().toString(), ...req.body };
  students.push(student);
  res.json(student);
});

// PUT
app.put("/students/:id", (req, res) => {
  const id = req.params.id;
  students = students.map(s =>
    s.id === id ? { ...s, ...req.body } : s
  );
  res.json({ message: "Updated" });
});

// DELETE
app.delete("/students/:id", (req, res) => {
  const id = req.params.id;
  students = students.filter(s => s.id !== id);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => console.log("Server running on 3000"));