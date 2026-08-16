const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Job title is required'],
        trim: true,
        maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    department: {
        type: String,
        required: [true, 'Department is required'],
        enum: ['Aerospace', 'Energy', 'Engineering', 'Research', 'Operations', 'Administration', 'Finance'],
    },
    location: {
        type: String,
        required: [true, 'Location is required'],
        trim: true,
    },
    type: {
        type: String,
        required: [true, 'Employment type is required'],
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
    },
    description: {
        type: String,
        required: [true, 'Job description is required'],
    },
    requirements: {
        type: [String],
        default: [],
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('Career', careerSchema);
