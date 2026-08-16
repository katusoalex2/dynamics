const mongoose = require('mongoose');
const crypto = require('crypto');

const newsletterSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    subscribedAt: {
        type: Date,
        default: Date.now,
    },
    unsubscribeToken: {
        type: String,
        unique: true,
        default: () => crypto.randomBytes(32).toString('hex'),
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Newsletter', newsletterSchema);
