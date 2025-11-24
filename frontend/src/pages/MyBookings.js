import '../styles/MyBookings.css';

function MyBookings({ bookings, user, onBackToMovies }) {
  return (
    <div className="mybookings-page">
      <div className="mybookings-container">
        <button className="back-btn" onClick={onBackToMovies}>← Back to Movies</button>

        <div className="mybookings-header">
          <h1>🎟️ My Bookings</h1>
          <p>Hello {user.name}, here are all your bookings</p>
        </div>

        {bookings.length === 0 ? (
          <div className="no-bookings">
            <div className="empty-icon">🎬</div>
            <h2>No Bookings Yet</h2>
            <p>You haven't booked any tickets yet. Start booking your favorite movies!</p>
            <button className="book-now-btn" onClick={onBackToMovies}>
              Book Now
            </button>
          </div>
        ) : (
          <div className="bookings-list">
            {bookings.map((booking, index) => (
              <div key={booking.id} className="booking-card">
                <div className="booking-header">
                  <div className="booking-title">
                    <span className="booking-number">Booking #{index + 1}</span>
                    <h3>{booking.movieTitle} {booking.movieEmoji}</h3>
                  </div>
                  <div className="booking-status">
                    <span className="status-badge">{booking.status}</span>
                  </div>
                </div>

                <div className="booking-content">
                  <div className="booking-section">
                    <h4>Booking ID</h4>
                    <p className="booking-id">{booking.id}</p>
                  </div>

                  <div className="booking-section">
                    <h4>Genre</h4>
                    <p>{booking.genre}</p>
                  </div>

                  <div className="booking-section">
                    <h4>Seats</h4>
                    <div className="seats-list">
                      {booking.seats.map(seat => (
                        <span key={seat} className="seat-badge">{seat}</span>
                      ))}
                    </div>
                  </div>

                  <div className="booking-section">
                    <h4>Number of Tickets</h4>
                    <p>{booking.seats.length}</p>
                  </div>

                  <div className="booking-section">
                    <h4>Total Amount</h4>
                    <p className="amount">₹ {booking.totalPrice}</p>
                  </div>

                  <div className="booking-section">
                    <h4>Payment Method</h4>
                    <p>{booking.paymentMethod.toUpperCase()}</p>
                  </div>

                  <div className="booking-section">
                    <h4>Booking Date & Time</h4>
                    <p>{booking.bookingDate} at {booking.bookingTime}</p>
                  </div>
                </div>

                <div className="booking-footer">
                  <button className="download-btn">📥 Download Ticket</button>
                  <button className="cancel-btn">❌ Cancel Booking</button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="bookings-summary">
          <h2>Booking Summary</h2>
          <div className="summary-stats">
            <div className="stat">
              <span className="stat-label">Total Bookings</span>
              <span className="stat-value">{bookings.length}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Total Tickets</span>
              <span className="stat-value">{bookings.reduce((sum, b) => sum + b.seats.length, 0)}</span>
            </div>
            <div className="stat">
              <span className="stat-label">Total Amount Spent</span>
              <span className="stat-value">₹ {bookings.reduce((sum, b) => sum + b.totalPrice, 0)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MyBookings;
