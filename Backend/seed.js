const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/userModel');
const Trainer = require('./models/trainerModel');
const Workout = require('./models/workoutModel');
const Booking = require('./models/bookingModel');

dotenv.config();
connectDB();

const seedData = async () => {
    try {
        await User.deleteMany();
        await Trainer.deleteMany();
        await Workout.deleteMany();
        await Booking.deleteMany();

        // Users (5 records)
        const users = await User.create([
            { name: 'John Doe', email: 'john@example.com', age: 25, membershipType: 'basic', active: true },
            { name: 'Jane Smith', email: 'jane@example.com', age: 30, membershipType: 'premium', active: true },
            { name: 'Mike Johnson', email: 'mike@example.com', age: 35, membershipType: 'elite', active: true },
            { name: 'Sarah Wilson', email: 'sarah@example.com', age: 28, membershipType: 'basic', active: false },
            { name: 'Tom Brown', email: 'tom@example.com', age: 40, membershipType: 'premium', active: true }
        ]);

        // Trainers (5 records)
        const trainers = await Trainer.create([
            { name: 'Alice Green', email: 'alice@gym.com', specialization: ['yoga'], experienceYears: 5, hourlyRate: 50, available: true, certifications: ['RYT-200'] },
            { name: 'Bob White', email: 'bob@gym.com', specialization: ['strength'], experienceYears: 8, hourlyRate: 70, available: true, certifications: ['CSCS'] },
            { name: 'Charlie Black', email: 'charlie@gym.com', specialization: ['cardio'], experienceYears: 3, hourlyRate: 40, available: false, certifications: ['ACE'] },
            { name: 'Diana Red', email: 'diana@gym.com', specialization: ['pilates'], experienceYears: 6, hourlyRate: 60, available: true, certifications: ['PMA'] },
            { name: 'Evan Blue', email: 'evan@gym.com', specialization: ['cross fit'], experienceYears: 4, hourlyRate: 55, available: true, certifications: ['CF-L1'] }
        ]);

        // Workouts (5 records)
        const workouts = await Workout.create([
            { title: 'Morning Yoga', description: 'Start your day with yoga', difficulty: 'beginner', durationMinutes: 60, type: 'yoga' },
            { title: 'HIIT Blast', description: 'High intensity interval training', difficulty: 'advanced', durationMinutes: 30, type: 'cardio' },
            { title: 'Full Body Strength', description: 'Strength training for all major muscle groups', difficulty: 'intermediate', durationMinutes: 45, type: 'strength' },
            { title: 'Core Crusher', description: 'Focus on abdominal muscles', difficulty: 'intermediate', durationMinutes: 20, type: 'strength' },
            { title: 'Pilates Flow', description: 'Improve flexibility and core strength', difficulty: 'beginner', durationMinutes: 50, type: 'pilates' }
        ]);

        // Bookings (1 record) - optional but good for testing get
        await Booking.create({
            user: users[1]._id,
            trainer: trainers[0]._id,
            scheduleTime: new Date(),
            workoutType: 'yoga',
            status: 'scheduled',
            notes: 'First session'
        });

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedData();
