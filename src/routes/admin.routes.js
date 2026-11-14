
const express = require("express");
const router = express.Router();

const {
  verifyJWT,
  verifyAdmin
} = require("../middlewares/auth.middleware");

const {
  getDashboardStats,
  getAllUsers,
  deleteUser,
  getAllAdminSessions,
  deleteAdminSession
} = require("../controllers/admin.controller");

// Protect all admin routes
router.use(verifyJWT, verifyAdmin);

// Dashboard
router.get("/dashboard", getDashboardStats);

// Users
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

// Admin Sessions
router.get("/sessions", getAllAdminSessions);
router.delete("/sessions/:id", deleteAdminSession);

module.exports = router;
