const express = require('express');
const mongoose = require('mongoose');

const router = express.Router();

// Define the ServiceBooking Schema
const serviceBookingSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  packageName: { type: String, required: true },
  vehicleType: { type: String, required: true },
  bookingDate: { type: Date, default: Date.now },
  status: { type: String, default: 'Pending' } // Default status
});

const ServiceBooking = mongoose.model('ServiceBooking', serviceBookingSchema);

// REST API endpoint: POST /bookService
router.post('/bookService', async (req, res) => {
  try {
    const { customerName, packageName, vehicleType } = req.body;

    // Basic validation
    if (!customerName || !packageName || !vehicleType) {
      return res.status(400).json({ 
        success: false, 
        message: 'Missing required fields: customerName, packageName, vehicleType' 
      });
    }

    // Create a new booking instance
    const newBooking = new ServiceBooking({
      customerName,
      packageName,
      vehicleType,
      status: 'Confirmed' // Assuming immediate confirmation for this logic
    });

    // Save to database
    await newBooking.save();

    // Return service booking status
    res.status(201).json({
      success: true,
      message: 'Service booked successfully',
      bookingId: newBooking._id,
      status: newBooking.status
    });

  } catch (error) {
    console.error('Error booking service:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal Server Error', 
      error: error.message 
    });
  }
});

module.exports = router;
