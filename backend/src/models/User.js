const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true,
        maxlength: [50, 'First name cannot exceed 50 characters'],
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true,
        maxlength: [50, 'Last name cannot exceed 50 characters'],
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    passwordHash: {
        type: String,
        select: false, // never return password in queries by default
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true, // allows multiple nulls
    },
    isEmailVerified: {
        type: Boolean,
        default: false,
    },
    verificationCode: {
        type: String,
        select: false,
    },
    verificationCodeExpiry: {
        type: Date,
        select: false,
    },
    passwordResetToken: {
        type: String,
        select: false,
    },
    passwordResetExpiry: {
        type: Date,
        select: false,
    },
    // Set directly in MongoDB — not via API
    isAdmin: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true,
});

// Instance method to check password
userSchema.methods.checkPassword = async function (candidatePassword) {
    if (!this.passwordHash) return false;
    return bcrypt.compare(candidatePassword, this.passwordHash);
};

// Static method to hash a password
userSchema.statics.hashPassword = async function (password) {
    return bcrypt.hash(password, 12);
};

module.exports = mongoose.model('User', userSchema);
