import '../styles/BookingConfirmation.css';

function BookingConfirmation({ booking, onViewBookings, onBackToMovies }) {
  return (
    <div className="confirmation-page">
      <div className="confirmation-container">
        <div className="confirmation-card">
          <div className="success-icon">✅</div>
          
          <h1>Booking Confirmed!</h1>
          <p className="confirmation-message">
            Your tickets have been successfully booked
          </p>

          <div className="booking-details">
            <div className="booking-id">
              <span className="label">Booking ID:</span>
              <span className="value">{booking.id}</span>
            </div>

            <div className="detail-section">
              <h2>Movie Details</h2>
              <div className="movie-info">
                <span className="movie-emoji">{booking.movieEmoji}</span>
                <div className="movie-text">
                  <h3>{booking.movieTitle}</h3>
                  <p>{booking.genre}</p>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h2>Seats</h2>
              <div className="seats-display">
                {booking.seats.map(seat => (
                  <span key={seat} className="seat-badge">{seat}</span>
                ))}
              </div>
            </div>

            <div className="detail-section">
              <h2>Payment Details</h2>
              <div className="payment-info">
                <div className="info-row">
                  <span>Number of Tickets:</span>
                  <span className="value">{booking.seats.length}</span>
                </div>
                <div className="info-row">
                  <span>Total Amount:</span>
                  <span className="value">₹ {booking.totalPrice}</span>
                </div>
                <div className="info-row">
                  <span>Payment Method:</span>
                  <span className="value">{booking.paymentMethod.toUpperCase()}</span>
                </div>
                <div className="info-row">
                  <span>Status:</span>
                  <span className="value status">{booking.status}</span>
                </div>
              </div>
            </div>

            <div className="detail-section">
              <h2>Booking Date & Time</h2>
              <div className="datetime-info">
                <div className="info-row">
                  <span>Date:</span>
                  <span className="value">{booking.bookingDate}</span>
                </div>
                <div className="info-row">
                  <span>Time:</span>
                  <span className="value">{booking.bookingTime}</span>
                </div>
              </div>
            </div>

            <div className="ticket-info">
              <p>📧 A confirmation email has been sent to your registered email address</p>
              <p>🎟️ Please carry your booking ID for entry to the cinema</p>
            </div>
          </div>

          <div className="action-buttons">
            <button className="primary-btn" onClick={onViewBookings}>
              View All Bookings
            </button>
            <button className="secondary-btn" onClick={onBackToMovies}>
              Book More Tickets
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingConfirmation;
