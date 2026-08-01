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
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";

        const skip = (page - 1) * limit;

        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ];
        }

        const totalUsers = await User.countDocuments(query);

        const users = await User.find(query)
            .select(
                "name email role accountStatus lastLogin totalLogins totalTimeSpent currentSession createdAt"
            )
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const usersWithLocation = await Promise.all(
            users.map(async (user) => {
                const latestLogin = await LoginHistory.findOne({
                    user: user._id,
                })
                    .sort({ loginTime: -1 })
                    .select("city country");

                return {
                    ...user.toObject(),
                    location:
                        latestLogin &&
                        latestLogin.city !== "Unknown" &&
                        latestLogin.country !== "Unknown"
                            ? `${latestLogin.city}, ${latestLogin.country}`
                            : "🌍 Location Unavailable",
                };
            })
        );
        res.status(200).json({
            success: true,
            users: usersWithLocation,
            currentPage: page,
            totalPages: Math.ceil(totalUsers / limit),
            totalUsers,
            limit,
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

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";

        const skip = (page - 1) * limit;

        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
                { ipAddress: { $regex: search, $options: "i" } },
                { city: { $regex: search, $options: "i" } },
                { country: { $regex: search, $options: "i" } },
                { browser: { $regex: search, $options: "i" } },
            ];
        }

        const totalRecords = await LoginHistory.countDocuments(query);

        const history = await LoginHistory.find(query)
            .populate("user", "name email")
            .sort({ loginTime: -1 })
            .skip(skip)
            .limit(limit);    

        const totalLogins = await LoginHistory.countDocuments();

        const onlineSessions = await LoginHistory.countDocuments({
            status: "Online",
        });

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todaysLogins = await LoginHistory.countDocuments({
            loginTime: { $gte: today },
        });

        const sessions = await LoginHistory.find().select("sessionDuration");

        const totalDuration = sessions.reduce(
            (sum, session) => sum + session.sessionDuration,
            0
        );

        const averageSession =
            sessions.length > 0
                ? Math.floor(totalDuration / sessions.length)
                : 0;

        res.status(200).json({
            success: true,

            history,

            stats: {
                totalLogins,
                onlineSessions,
                todaysLogins,
                averageSession,
            },

            currentPage: page,
            totalPages: Math.ceil(totalRecords / limit),
            totalRecords,
            limit,
        });
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Server Error",
        });
    }
};

const getActiveSessions = async (req, res) => {
    try {
        const activeSessions = await LoginHistory.find({
            status: "Online",
        })
            .populate("user", "name email role")
            .sort({ loginTime: -1 });
        return res.status(200).json({
            success: true,
            count: activeSessions.length,
            activeSessions,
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


const forceLogout = async (req, res) => {
    try {
        const { sessionId } = req.params;

        const session = await LoginHistory.findById(sessionId);

        if (!session) {
            return res.status(404).json({
                success: false,
                message: "Session not found",
            });
        }

        session.status = "Offline";
        session.logoutTime = new Date();

        session.sessionDuration = Math.floor(
            (session.logoutTime - session.loginTime) / 1000
        );

        await session.save();

        await User.findByIdAndUpdate(session.user, {
            currentSession: null,
        });

        res.status(200).json({
            success: true,
            message: "User logged out successfully.",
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
    getActiveSessions,
    forceLogout,
    deleteUser,
};