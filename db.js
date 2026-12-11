   // Import Mongoose to work with MongoDB
const mongoose = require('mongoose');

// Function to connect to MongoDB
const connectDB = async () => {
    try {
        // Connect to MongoDB using Mongoose
        await mongoose.connect('mongodb://localhost:27017/finalblogspace', {
        });

        console.log('MongoDB connected successfully');   
    } catch (err) {
        console.error('Failed to connect to MongoDB:', err.message);
        process.exit(1); // Exit process with failure
    }
};

// Export the function so it can be used in other files
module.exports = connectDB;
