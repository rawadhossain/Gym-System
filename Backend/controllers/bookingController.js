const Booking = require('../models/bookingModel');
const User = require('../models/userModel');
const Trainer = require('../models/trainerModel');

const createBooking = async (req, res) => {
    try {
        const { user, trainer, date, workoutType, notes } = req.body;


        const USER = await User.findById(user);
        if (!USER) {
            return res.status(404).json({ message: 'User not found' });
        }
        if (USER.membershipType === 'basic') {
            return res.status(400).json({ message: 'Upgrade to Premium or Elite to schedule workouts' });
        }

        const TRAINER = await Trainer.findById(trainer);
        if (!TRAINER) {
            return res.status(404).json({ message: 'Trainer not found' });
        }
        if (!TRAINER.available) {
            return res.status(400).json({ message: 'Trainer is not available' });
        }

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return res.status(400).json({ message: "Invalid date format" });
        }
        
        const booking = await Booking.create({
            user: user,
            trainer: trainer,
            scheduleTime: date,
            workoutType,
            notes
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('user', 'name email membershipType')
            .populate('trainer', 'name specialization');
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getBookings
};
