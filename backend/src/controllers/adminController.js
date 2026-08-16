const User = require('../models/User');
const NewsArticle = require('../models/NewsArticle');
const Career = require('../models/Career');
const Newsletter = require('../models/Newsletter');

// GET /api/admin/stats
exports.getStats = async (req, res) => {
    try {
        const [totalUsers, totalArticles, activeOpenings, totalSubscribers] = await Promise.all([
            User.countDocuments(),
            NewsArticle.countDocuments({ isPublished: true }),
            Career.countDocuments({ isActive: true }),
            Newsletter.countDocuments({ isActive: true }),
        ]);

        const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5)
            .select('firstName lastName email createdAt');
        const recentArticles = await NewsArticle.find().sort({ createdAt: -1 }).limit(5)
            .select('title category isPublished createdAt');

        res.status(200).json({
            stats: { totalUsers, totalArticles, activeOpenings, totalSubscribers },
            recentUsers,
            recentArticles,
        });
    } catch (err) {
        console.error('Admin stats error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// GET /api/admin/users
exports.getUsers = async (req, res) => {
    try {
        const { search } = req.query;
        const filter = {};
        if (search) {
            filter.$or = [
                { firstName: { $regex: search, $options: 'i' } },
                { lastName: { $regex: search, $options: 'i' } },
                { email: { $regex: search, $options: 'i' } },
            ];
        }
        const users = await User.find(filter).sort({ createdAt: -1 })
            .select('firstName lastName email isAdmin isEmailVerified createdAt');
        res.status(200).json({ users, total: users.length });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// DELETE /api/admin/users/:id
exports.deleteUser = async (req, res) => {
    try {
        if (req.params.id === req.user._id.toString()) {
            return res.status(400).json({ error: 'You cannot delete your own account.' });
        }
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ error: 'User not found.' });
        res.status(200).json({ message: 'User deleted.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};
