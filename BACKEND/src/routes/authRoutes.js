const express = require("express");

const {
    registerUser,
    loginUser,
    googleLogin,
    logoutUser,
    logoutOnUnload,
    getMe,
    forgotPassword,
    resetPassword,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// REGISTER

router.post("/register", registerUser);

// LOGIN

router.post("/login", loginUser);

router.post("/google", googleLogin);

//LogoutUser
router.post("/logout", protect, logoutUser);
 

router.post("/logout-unload", protect, logoutOnUnload);

// FORGOT PASSWORD

router.post("/forgot-password", forgotPassword);

// RESET PASSWORD

router.put("/reset-password/:token", resetPassword);

// GET CURRENT USER

router.get("/me", protect, getMe);

module.exports = router;
