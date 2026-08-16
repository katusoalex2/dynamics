const Career = require('../models/Career');

// GET /api/careers — Public: active openings
exports.getCareers = async (req, res) => {
    try {
        const careers = await Career.find({ isActive: true }).sort({ createdAt: -1 });
        res.status(200).json({ careers });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// GET /api/careers/all — Admin: all openings
exports.getAllCareers = async (req, res) => {
    try {
        const careers = await Career.find().sort({ createdAt: -1 });
        res.status(200).json({ careers });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// GET /api/careers/:id — Public: single opening
exports.getCareerById = async (req, res) => {
    try {
        const career = await Career.findById(req.params.id);
        if (!career || !career.isActive) return res.status(404).json({ error: 'Opening not found.' });
        res.status(200).json({ career });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// POST /api/careers — Admin: create
exports.createCareer = async (req, res) => {
    try {
        const career = await Career.create(req.body);
        res.status(201).json({ message: 'Opening created.', career });
    } catch (err) {
        console.error('createCareer error:', err);
        res.status(500).json({ error: 'Server error.' });
    }
};

// PUT /api/careers/:id — Admin: update
exports.updateCareer = async (req, res) => {
    try {
        const career = await Career.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!career) return res.status(404).json({ error: 'Opening not found.' });
        res.status(200).json({ message: 'Opening updated.', career });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};

// DELETE /api/careers/:id — Admin: delete
exports.deleteCareer = async (req, res) => {
    try {
        const career = await Career.findByIdAndDelete(req.params.id);
        if (!career) return res.status(404).json({ error: 'Opening not found.' });
        res.status(200).json({ message: 'Opening deleted.' });
    } catch (err) {
        res.status(500).json({ error: 'Server error.' });
    }
};
