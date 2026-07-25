const User = require("../models/User");
const LoginHistory = require("../models/LoginHistory");


const toggleUserStatus = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        user.accountStatus =
            user.accountStatus === "Active" ? "Blocked" : "Active";

        await user.save();

        res.status(200).json({
            success: true,
            message: `User ${
                user.accountStatus === "Blocked" ? "Blocked" : "Activated"
            } successfully`,
            accountStatus: user.accountStatus,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();

        const totalAdmins = await User.countDocuments({
            role: "admin",
        });

        const activeUsers = await User.countDocuments({
            accountStatus: "Active",
        });

        const blockedUsers = await User.countDocuments({
            accountStatus: "Blocked",
        });

        const onlineUsers = await User.countDocuments({
            currentSession: { $ne: null },
        });

        res.status(200).json({
            success: true,
            data: {
                totalUsers,
                totalAdmins,
                activeUsers,
                blockedUsers,
                onlineUsers,
            },
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const getAllUsers = async (req, res) => {
    try {
        const { search = "" } = req.query;

        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ];
        }

        const users = await User.find(query)
            .select(
                "name email role accountStatus lastLogin totalLogins totalTimeSpent currentSession createdAt"
            )
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            users,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};


const getUserById = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId).select(
            "name email role accountStatus lastLogin totalLogins totalTimeSpent currentSession createdAt"
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        res.status(200).json({
            success: true,
            user,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const getLoginHistory = async (req, res) => {
    try {
        const history = await LoginHistory.find()
            .populate("user", "name email")
            .sort({ loginTime: -1 });

        res.status(200).json({
            success: true,
            count: history.length,
            history,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }

        // Prevent deleting admin accounts
        if (user.role === "admin") {
            return res.status(403).json({
                success: false,
                message: "Admin account cannot be deleted.",
            });
        }

        await User.findByIdAndDelete(userId);

        res.status(200).json({
            success: true,
            message: "User deleted successfully.",
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};


module.exports = {
    toggleUserStatus,
    getDashboardStats,
    getAllUsers,
    getUserById,
    getLoginHistory,
    deleteUser,
};