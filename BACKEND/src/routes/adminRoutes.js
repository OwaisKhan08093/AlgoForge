const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const isAdmin = require("../middleware/isAdmin");

const {
    toggleUserStatus,
    getDashboardStats,
    getAllUsers,
    getUserById,
    getLoginHistory,
    getActiveSessions,
    forceLogout,
    deleteUser,
} = require("../controllers/adminController");

router.get("/dashboard", protect, isAdmin, getDashboardStats);

router.get("/users", protect, isAdmin, getAllUsers);

router.get("/login-history", protect, isAdmin, getLoginHistory);

router.get("/active-sessions", protect, isAdmin, getActiveSessions);
router.put("/force-logout/:sessionId", protect, isAdmin, forceLogout);

router.get("/users/:userId", protect, isAdmin, getUserById);

router.put("/users/:userId/status", protect, isAdmin, toggleUserStatus);

router.delete("/users/:userId", protect, isAdmin, deleteUser);
module.exports = router;
