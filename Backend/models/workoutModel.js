const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        default: 'beginner'
    },
    durationMinutes: {
        type: Number,
        required: true
    },
    type: {
        type: String,
        enum: ['strength', 'cardio', 'yoga', 'pilates', 'cross fit', 'other'],
        default: 'other'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Workout', workoutSchema);
