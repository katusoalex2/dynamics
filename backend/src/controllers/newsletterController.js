const Newsletter = require('../models/Newsletter');
const { sendNewsletterWelcome, sendNewsletterBroadcast } = require('../utils/email');

// POST /api/newsletter/subscribe — Public
exports.subscribe = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required.' });

        const existing = await Newsletter.findOne({ email: email.toLowerCase() });

        if (existing) {
            if (existing.isActive) {
                return res.status(409).json({ error: 'This email is already subscribed.' });
            }
            // Re-subscribe
            existing.isActive = true;
            existing.subscribedAt = new Date();
            await existing.save();
            return res.status(200).json({ message: 'Successfully re-subscribed!' });
        }

        const subscriber = await Newsletter.create({ email });
        await sendNewsletterWelcome(subscriber.email, subscriber.unsubscribeToken);

        res.status(201).json({ message: 'Successfully subscribed! Check your email for a welcome message.' });
    } catch (err) {
        console.error('Subscribe error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// GET /api/newsletter/unsubscribe?token=... — Public
exports.unsubscribe = async (req, res) => {
    try {
        const { token } = req.query;
        if (!token) return res.status(400).json({ error: 'Unsubscribe token is required.' });

        const subscriber = await Newsletter.findOne({ unsubscribeToken: token });
        if (!subscriber) return res.status(404).json({ error: 'Invalid unsubscribe link.' });

        subscriber.isActive = false;
        await subscriber.save();

        res.status(200).json({ message: 'You have been unsubscribed from Luna Dynamics updates.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// GET /api/newsletter/subscribers — Admin only
exports.getSubscribers = async (req, res) => {
    try {
        const subscribers = await Newsletter.find({ isActive: true }).sort({ subscribedAt: -1 });
        res.status(200).json({ subscribers, total: subscribers.length });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// POST /api/newsletter/send — Admin only
exports.sendNewsletter = async (req, res) => {
    try {
        const { subject, htmlContent } = req.body;

        if (!subject || !htmlContent) {
            return res.status(400).json({ error: 'Subject and content are required.' });
        }

        const subscribers = await Newsletter.find({ isActive: true });

        if (subscribers.length === 0) {
            return res.status(400).json({ error: 'No active subscribers to send to.' });
        }

        const results = await sendNewsletterBroadcast(subscribers, subject, htmlContent);

        res.status(200).json({
            message: `Newsletter sent to ${results.sent} subscribers.`,
            results,
        });
    } catch (err) {
        console.error('Send newsletter error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};
