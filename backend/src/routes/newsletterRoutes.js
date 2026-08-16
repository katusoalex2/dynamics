const express = require('express');
const router = express.Router();
const newsletterController = require('../controllers/newsletterController');
const { protect, requireAdmin } = require('../middleware/auth');
const rateLimit = require('express-rate-limit');

const subscribeLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 5, // Limit each IP to 5 subscriptions per hour
    message: { error: 'Too many subscription attempts from this IP, please try again later.' },
});

// Public routes
router.post('/subscribe', subscribeLimiter, newsletterController.subscribe);
router.get('/unsubscribe', newsletterController.unsubscribe);

// Admin routes
router.get('/subscribers', protect, requireAdmin, newsletterController.getSubscribers);
router.post('/send', protect, requireAdmin, newsletterController.sendNewsletter);

module.exports = router;
