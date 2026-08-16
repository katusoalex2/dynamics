const NewsArticle = require('../models/NewsArticle');

// ─────────────────────────────────────────────────────────
// GET /api/news  — Public: list published articles
// ─────────────────────────────────────────────────────────
exports.getArticles = async (req, res) => {
    try {
        const { category, limit = 20, page = 1 } = req.query;
        const filter = { isPublished: true };
        if (category) filter.category = category;

        const skip = (parseInt(page) - 1) * parseInt(limit);
        const [articles, total] = await Promise.all([
            NewsArticle.find(filter)
                .sort({ publishedAt: -1 })
                .skip(skip)
                .limit(parseInt(limit))
                .populate('author', 'firstName lastName'),
            NewsArticle.countDocuments(filter),
        ]);

        res.status(200).json({ articles, total, page: parseInt(page), limit: parseInt(limit) });
    } catch (err) {
        console.error('getArticles error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// GET /api/news/all  — Admin: list all articles
// ─────────────────────────────────────────────────────────
exports.getAllArticles = async (req, res) => {
    try {
        const articles = await NewsArticle.find()
            .sort({ createdAt: -1 })
            .populate('author', 'firstName lastName');
        res.status(200).json({ articles });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// GET /api/news/:slug  — Public: get single article
// ─────────────────────────────────────────────────────────
exports.getArticleBySlug = async (req, res) => {
    try {
        const article = await NewsArticle.findOne({
            slug: req.params.slug,
            isPublished: true,
        }).populate('author', 'firstName lastName');

        if (!article) return res.status(404).json({ error: 'Article not found.' });

        res.status(200).json({ article });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/news  — Admin: create article
// ─────────────────────────────────────────────────────────
exports.createArticle = async (req, res) => {
    try {
        const { title, slug, excerpt, content, category, imageUrl, isPublished } = req.body;

        const article = await NewsArticle.create({
            title,
            slug,
            excerpt,
            content,
            category,
            imageUrl,
            isPublished: isPublished || false,
            author: req.user._id,
        });

        res.status(201).json({ message: 'Article created.', article });
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ error: 'A article with this slug already exists.' });
        console.error('createArticle error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// PUT /api/news/:id  — Admin: update article
// ─────────────────────────────────────────────────────────
exports.updateArticle = async (req, res) => {
    try {
        const article = await NewsArticle.findByIdAndUpdate(
            req.params.id,
            { ...req.body },
            { new: true, runValidators: true }
        );

        if (!article) return res.status(404).json({ error: 'Article not found.' });

        res.status(200).json({ message: 'Article updated.', article });
    } catch (err) {
        console.error('updateArticle error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// DELETE /api/news/:id  — Admin: delete article
// ─────────────────────────────────────────────────────────
exports.deleteArticle = async (req, res) => {
    try {
        const article = await NewsArticle.findByIdAndDelete(req.params.id);
        if (!article) return res.status(404).json({ error: 'Article not found.' });
        res.status(200).json({ message: 'Article deleted.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};
