const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

const router = express.Router();

// Add Student
router.post("/", authMiddleware, addStudent);

// Get All Students
router.get("/", authMiddleware, getStudents);

// Update Student
router.put("/:id", authMiddleware, updateStudent);

// Delete Student
router.delete("/:id", authMiddleware, deleteStudent);

module.exports = router;