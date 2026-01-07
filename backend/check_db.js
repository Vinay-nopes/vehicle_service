const mongoose = require('mongoose');

// Connect to the SAME database
const MONGODB_URI = 'mongodb+srv://vehicleAdmin:Vinay2005@cluster0.rlouqve.mongodb.net/vehicle_service_db?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to MongoDB...');
        // Define the same schema to query
        const ServiceBooking = mongoose.model('ServiceBooking', new mongoose.Schema({
            customerName: String,
            packageName: String,
            vehicleType: String,
            status: String,
            bookingDate: Date
        }));

        // Find ALL bookings
        return ServiceBooking.find({});
    })
    .then(bookings => {
        console.log('\n--- CURRENT DATABASE RECORDS ---');
        console.log(JSON.stringify(bookings, null, 2));
        console.log('--------------------------------\n');
        mongoose.connection.close();
    })
    .catch(err => {
        console.error('Error:', err);
        mongoose.connection.close();
    });
