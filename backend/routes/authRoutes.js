const express = require("express");

const {
  signup,
  login,
  updateProfileImage,
  updateProfile
} = require("../controllers/authController");

const upload = require("../middleware/upload");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// Signup + Profile Image Upload
router.post(
  "/signup",
  upload.single("image"),
  signup
);


// Login
router.post(
  "/login",
  login
);


// Update User Profile Image
router.put(
  "/profile-image",
  authMiddleware,
  upload.single("image"),
  updateProfileImage
);


// Update Complete Profile
router.put(
  "/profile",
  authMiddleware,
  upload.single("image"),
  updateProfile
);


module.exports = router;