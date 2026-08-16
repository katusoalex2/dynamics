const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const { protect, requireAdmin } = require('../middleware/auth');

// Public routes
router.get('/', newsController.getArticles);
router.get('/:slug', newsController.getArticleBySlug);

// Admin routes
router.get('/all', protect, requireAdmin, newsController.getAllArticles);
router.post('/', protect, requireAdmin, newsController.createArticle);
router.put('/:id', protect, requireAdmin, newsController.updateArticle);
router.delete('/:id', protect, requireAdmin, newsController.deleteArticle);

module.exports = router;
