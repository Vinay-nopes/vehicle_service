import React, { useState } from 'react';
import './VehiclePackages.css';

const VehicleServicePackages = () => {
    // Service Packages Data
    const packages = [
        {
            packageName: 'Car wash',
            price: '1220',
            servicesIncluded: ['Exterior Wash', 'Vacuuming', 'Tire Shine'],
            validity: '30 Days',
            status: 'Available'
        },
        {
            packageName: 'Premium Car Wash',
            price: '5000',
            servicesIncluded: ['Exterior Wash', 'Vacuuming', 'Interior Shampoo', 'Waxing'],
            validity: '60 Days',
            status: 'Available'
        },
        {
            packageName: 'premium plus car wash',
            price: '1000',
            servicesIncluded: ['Oil Change', 'Filter Replacement', 'Full Inspection'],
            validity: '90 Days',
            status: 'Expired'
        }
    ];

    // State to store selected package
    const [selectedPackage, setSelectedPackage] = useState(null);
    const [customerName, setCustomerName] = useState('');
    const [vehicleType, setVehicleType] = useState('');
    const [bookingStatus, setBookingStatus] = useState(null);
    const [confirmedBooking, setConfirmedBooking] = useState(null);
    const [bookingHistory, setBookingHistory] = useState([]);

    // Handle "Book Service" click
    const handleBookClick = (pkg) => {
        setSelectedPackage(pkg);
        setBookingStatus(null); // Reset status on new selection
        setConfirmedBooking(null);
        // Smooth scroll to booking section
        setTimeout(() => {
            const element = document.getElementById('booking-section');
            if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    // Optional: Function to simulate booking (connects to backend logic)
    const handleConfirmBooking = async () => {
        if (!selectedPackage || !customerName || !vehicleType) {
            alert('Please fill in all details');
            return;
        }

        // Validation Logic
        if (customerName.trim() !== 'vinay') {
            alert('invalid username');
            return;
        }

        const validVehicleTypes = ['sedan', 'suv', 'truck'];
        if (!validVehicleTypes.includes(vehicleType.toLowerCase().trim())) {
            alert('Invalid vehicle type. Allowed types: Sedan, SUV, Truck');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/bookService', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerName,
                    packageName: selectedPackage.packageName,
                    vehicleType
                })
            });
            const data = await response.json();
            setBookingStatus(data.message);

            if (response.ok) {
                const newBooking = {
                    customerName,
                    vehicleType,
                    packageName: selectedPackage.packageName,
                    price: selectedPackage.price,
                    timestamp: new Date().toISOString()
                };
                setConfirmedBooking(newBooking);
                setBookingHistory(prev => [newBooking, ...prev]);
            }
        } catch (error) {
            console.error("Booking failed", error);
            setBookingStatus("Booking failed (check console)");
        }
    };


    return (
        <div className="vehicle-packages-container">
            <h1 className="page-title">Vehicle Service Packages</h1>

            {/* Package List */}
            <div className="packages-grid">
                {packages.map((pkg, index) => (
                    <div
                        key={index}
                        className={`package-card ${pkg.status !== 'Available' ? 'unavailable' : ''}`}
                    >
                        <div className="card-header">
                            <h3>{pkg.packageName}</h3>
                            <div className="price">{pkg.price}</div>
                            <span className={`status-badge ${pkg.status.toLowerCase()}`}>
                                {pkg.status}
                            </span>
                        </div>

                        <ul className="features-list">
                            {pkg.servicesIncluded.map((service, i) => (
                                <li key={i}>{service}</li>
                            ))}
                        </ul>

                        {pkg.status === 'Available' ? (
                            <button
                                onClick={() => handleBookClick(pkg)}
                                className="btn-primary"
                            >
                                Book Service
                            </button>
                        ) : (
                            <button disabled className="btn-disabled">Unavailable</button>
                        )}
                    </div>
                ))}
            </div>

            {/* Selected Package Details */}
            {/* Selected Package Details or Confirmation Card */}
            {selectedPackage && (
                <div id="booking-section" className="booking-section">
                    <div className="booking-card">
                        {!confirmedBooking ? (
                            <>
                                <h2>Complete Your Booking</h2>

                                <div className="booking-details">
                                    <div className="detail-item">
                                        <span className="detail-label">Selected Package</span>
                                        <span className="detail-value">{selectedPackage.packageName}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Price</span>
                                        <span className="detail-value">{selectedPackage.price}</span>
                                    </div>
                                    <div className="detail-item">
                                        <span className="detail-label">Validity</span>
                                        <span className="detail-value">{selectedPackage.validity}</span>
                                    </div>
                                </div>

                                <div className="booking-form">
                                    <div className="form-group">
                                        <label>Customer Name</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={customerName}
                                            onChange={(e) => setCustomerName(e.target.value)}
                                            placeholder="Enter your name"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Vehicle Type</label>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={vehicleType}
                                            onChange={(e) => setVehicleType(e.target.value)}
                                            placeholder="e.g., Sedan, SUV, Truck"
                                        />
                                    </div>

                                    <button
                                        onClick={handleConfirmBooking}
                                        className="btn-confirm"
                                    >
                                        Confirm Booking
                                    </button>

                                    {bookingStatus && (
                                        <div className="booking-status" style={{
                                            backgroundColor: bookingStatus.includes('success') ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                                            color: bookingStatus.includes('success') ? '#10b981' : '#ef4444'
                                        }}>
                                            {bookingStatus}
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            <div className="confirmation-content">
                                <div className="success-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M22 4L12 14.01l-3-3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h2>Booking Confirmed!</h2>
                                <p className="confirmation-message">Thank you for choosing our service.</p>

                                <div className="confirmation-details">
                                    <div className="conf-item">
                                        <span className="conf-label">Customer</span>
                                        <span className="conf-value">{confirmedBooking.customerName}</span>
                                    </div>
                                    <div className="conf-item">
                                        <span className="conf-label">Vehicle</span>
                                        <span className="conf-value">{confirmedBooking.vehicleType}</span>
                                    </div>
                                    <div className="conf-item">
                                        <span className="conf-label">Package</span>
                                        <span className="conf-value">{confirmedBooking.packageName}</span>
                                    </div>
                                </div>

                                <button
                                    className="btn-primary"
                                    onClick={() => {
                                        setConfirmedBooking(null);
                                        setSelectedPackage(null);
                                        setCustomerName('');
                                        setVehicleType('');
                                        setBookingStatus(null);
                                    }}
                                    style={{ marginTop: '2rem', width: '100%' }}
                                >
                                    Book Another Service
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
            {/* Booking History Section */}
            {bookingHistory.length > 0 && (
                <div className="booking-history-section">
                    <h2 className="history-title">Your Booking History</h2>
                    <div className="history-grid">
                        {bookingHistory.map((booking, index) => (
                            <div key={index} className="history-card">
                                <div className="history-header">
                                    <span className="history-date">
                                        {new Date(booking.timestamp).toLocaleDateString()}
                                    </span>
                                    <span className="history-status">Confirmed</span>
                                </div>
                                <div className="history-details">
                                    <div className="history-row">
                                        <span>Customer</span>
                                        <strong>{booking.customerName}</strong>
                                    </div>
                                    <div className="history-row">
                                        <span>Vehicle</span>
                                        <strong>{booking.vehicleType}</strong>
                                    </div>
                                    <div className="history-row">
                                        <span>Package</span>
                                        <strong>{booking.packageName}</strong>
                                    </div>
                                    <div className="history-row">
                                        <span>Price</span>
                                        <strong>{booking.price}</strong>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default VehicleServicePackages;
