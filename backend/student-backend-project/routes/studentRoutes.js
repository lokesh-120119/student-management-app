console.log("STUDENT ROUTES FILE LOADING")

const express = require("express");
const router = express.Router();

let students = [
  { id: 1, name: "LOKESH", dept: "CSE", age: 21 },
  { id: 2, name: "VEERA", dept: "CSE", age: 22 }
];

// GET ALL
router.get("/", (req, res) => {
  res.json(students);
});

// GET BY ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "student not found" });
  }

  res.json(student);
});

// POST
router.post("/", (req, res) => {
  const { name, dept, age } = req.body;

  const newstudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    dept,
    age
  };

  students.push(newstudent);

  res.status(201).json({
    message: "student added successfully",
    newstudent
  });
});

// PUT
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, dept, age } = req.body;

  const student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "student not found" });
  }

  if (name) student.name = name;
  if (dept) student.dept = dept;
  if (age) student.age = age;

  res.json({
    message: "student updated successfully",
    student
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "student not found" });
  }

  const deletedStudent = students.splice(index, 1);

  res.json({
    message: "student deleted successfully",
    deletedStudent
  });
});

module.exports = router;
