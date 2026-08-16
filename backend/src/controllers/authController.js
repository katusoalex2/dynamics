const crypto = require('crypto');
const { OAuth2Client } = require('google-auth-library');
const User = require('../models/User');
const { sendOTPEmail, sendPasswordResetEmail } = require('../utils/email');
const { signToken } = require('../middleware/auth');

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ── Helper: generate 6-digit OTP ──────────────────────
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

// ─────────────────────────────────────────────────────────
// POST /api/auth/register
// ─────────────────────────────────────────────────────────
exports.register = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({ error: 'All fields are required.' });
        }

        if (password.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters.' });
        }

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            // If already registered but not verified, resend OTP
            if (!existing.isEmailVerified) {
                const code = generateOTP();
                existing.verificationCode = code;
                existing.verificationCodeExpiry = new Date(Date.now() + 15 * 60 * 1000); // 15 min
                await existing.save();
                await sendOTPEmail(email, firstName, code);
                return res.status(200).json({
                    message: 'Account already exists but email is not verified. A new code has been sent.',
                    email,
                });
            }
            return res.status(409).json({ error: 'An account with this email already exists.' });
        }

        const passwordHash = await User.hashPassword(password);
        const code = generateOTP();

        const user = await User.create({
            firstName,
            lastName,
            email,
            passwordHash,
            verificationCode: code,
            verificationCodeExpiry: new Date(Date.now() + 15 * 60 * 1000),
        });

        await sendOTPEmail(email, firstName, code);

        res.status(201).json({
            message: 'Registration successful! Check your email for the verification code.',
            email: user.email,
        });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ error: 'Server error during registration.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/auth/verify-email
// ─────────────────────────────────────────────────────────
exports.verifyEmail = async (req, res) => {
    try {
        const { email, code } = req.body;

        if (!email || !code) {
            return res.status(400).json({ error: 'Email and verification code are required.' });
        }

        const user = await User.findOne({ email: email.toLowerCase() })
            .select('+verificationCode +verificationCodeExpiry');

        if (!user) {
            return res.status(404).json({ error: 'No account found with this email.' });
        }

        if (user.isEmailVerified) {
            return res.status(400).json({ error: 'Email is already verified. Please log in.' });
        }

        if (!user.verificationCode || user.verificationCode !== code) {
            return res.status(400).json({ error: 'Invalid verification code.' });
        }

        if (user.verificationCodeExpiry < Date.now()) {
            return res.status(400).json({ error: 'Verification code has expired. Please request a new one.' });
        }

        user.isEmailVerified = true;
        user.verificationCode = undefined;
        user.verificationCodeExpiry = undefined;
        await user.save();

        const token = signToken(user);

        res.status(200).json({
            message: 'Email verified successfully!',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isAdmin: user.isAdmin,
            },
        });
    } catch (err) {
        console.error('Verify email error:', err);
        res.status(500).json({ error: 'Server error during verification.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/auth/resend-verification
// ─────────────────────────────────────────────────────────
exports.resendVerification = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) return res.status(400).json({ error: 'Email is required.' });

        const user = await User.findOne({ email: email.toLowerCase() })
            .select('+verificationCode +verificationCodeExpiry');

        if (!user) return res.status(404).json({ error: 'No account found with this email.' });
        if (user.isEmailVerified) return res.status(400).json({ error: 'Email is already verified.' });

        // Throttle: only allow resend if old code has less than 10 min left (i.e., it was issued > 5 min ago)
        if (user.verificationCodeExpiry && user.verificationCodeExpiry > Date.now() + 10 * 60 * 1000) {
            return res.status(429).json({ error: 'Please wait before requesting another code.' });
        }

        const code = generateOTP();
        user.verificationCode = code;
        user.verificationCodeExpiry = new Date(Date.now() + 15 * 60 * 1000);
        await user.save();

        await sendOTPEmail(email, user.firstName, code);

        res.status(200).json({ message: 'A new verification code has been sent to your email.' });
    } catch (err) {
        console.error('Resend verification error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/auth/login
// ─────────────────────────────────────────────────────────
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password are required.' });
        }

        const user = await User.findOne({ email: email.toLowerCase() }).select('+passwordHash +isAdmin');

        if (!user || !user.passwordHash) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        const isMatch = await user.checkPassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid email or password.' });
        }

        if (!user.isEmailVerified) {
            return res.status(403).json({
                error: 'Please verify your email before logging in.',
                requiresVerification: true,
                email: user.email,
            });
        }

        const token = signToken(user);

        res.status(200).json({
            message: 'Login successful.',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isAdmin: user.isAdmin,
            },
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error during login.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/auth/google
// ─────────────────────────────────────────────────────────
exports.googleLogin = async (req, res) => {
    try {
        const { idToken } = req.body;

        if (!idToken) return res.status(400).json({ error: 'Google ID token is required.' });

        const ticket = await googleClient.verifyIdToken({
            idToken,
            audience: process.env.GOOGLE_CLIENT_ID,
        });

        const { sub: googleId, email, given_name: firstName, family_name: lastName } = ticket.getPayload();

        let user = await User.findOne({ $or: [{ googleId }, { email }] }).select('+isAdmin');

        if (user) {
            // Link Google ID if missing
            if (!user.googleId) {
                user.googleId = googleId;
                user.isEmailVerified = true;
                await user.save();
            }
        } else {
            // Create new user via Google
            user = await User.create({
                firstName,
                lastName,
                email,
                googleId,
                isEmailVerified: true, // Google already verified the email
            });
        }

        const token = signToken(user);

        res.status(200).json({
            message: 'Google login successful.',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                isAdmin: user.isAdmin,
            },
        });
    } catch (err) {
        console.error('Google login error:', err);
        res.status(401).json({ error: 'Invalid Google token.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/auth/forgot-password
// ─────────────────────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ error: 'Email is required.' });

        const user = await User.findOne({ email: email.toLowerCase() });

        // Always respond OK to prevent email enumeration
        if (!user) {
            return res.status(200).json({ message: 'If an account exists, a reset link has been sent.' });
        }

        const resetToken = crypto.randomBytes(32).toString('hex');
        user.passwordResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
        user.passwordResetExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
        await user.save({ validateBeforeSave: false });

        await sendPasswordResetEmail(email, user.firstName, resetToken);

        res.status(200).json({ message: 'If an account exists, a reset link has been sent.' });
    } catch (err) {
        console.error('Forgot password error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// POST /api/auth/reset-password
// ─────────────────────────────────────────────────────────
exports.resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;

        if (!token || !password) {
            return res.status(400).json({ error: 'Token and new password are required.' });
        }

        if (password.length < 8) {
            return res.status(400).json({ error: 'Password must be at least 8 characters.' });
        }

        const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

        const user = await User.findOne({
            passwordResetToken: hashedToken,
            passwordResetExpiry: { $gt: Date.now() },
        }).select('+passwordResetToken +passwordResetExpiry');

        if (!user) {
            return res.status(400).json({ error: 'Invalid or expired reset token.' });
        }

        user.passwordHash = await User.hashPassword(password);
        user.passwordResetToken = undefined;
        user.passwordResetExpiry = undefined;
        await user.save();

        const jwtToken = signToken(user);

        res.status(200).json({
            message: 'Password reset successful!',
            token: jwtToken,
        });
    } catch (err) {
        console.error('Reset password error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// ─────────────────────────────────────────────────────────
// GET /api/auth/me
// ─────────────────────────────────────────────────────────
exports.getMe = async (req, res) => {
    try {
        res.status(200).json({
            user: {
                id: req.user._id,
                firstName: req.user.firstName,
                lastName: req.user.lastName,
                email: req.user.email,
                isAdmin: req.user.isAdmin,
                isEmailVerified: req.user.isEmailVerified,
                createdAt: req.user.createdAt,
            },
        });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};
