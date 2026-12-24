const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");

const {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");


const router = express.Router();


// Add Student + Image Upload + Debug
router.post(
  "/",
  authMiddleware,
  upload.single("image"),

  (req, res, next) => {

    console.log("========== IMAGE UPLOAD DEBUG ==========");

    console.log("BODY:", req.body);

    console.log("FILE:", req.file);

    console.log("========================================");

    next();

  },

  addStudent
);



// Get All Students
router.get(
  "/",
  authMiddleware,
  getStudents
);



// Update Student + Optional Image Replacement
router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateStudent
);



// Delete Student
router.delete(
  "/:id",
  authMiddleware,
  deleteStudent
);



module.exports = router;