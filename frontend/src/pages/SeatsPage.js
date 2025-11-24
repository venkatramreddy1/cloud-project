import { useState, useEffect } from 'react';
import '../styles/SeatsPage.css';

function SeatsPage({ movie, user, onSeatsSelected, onCancel }) {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 10;
  
  const [seats, setSeats] = useState({});
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Initialize seats with random bookings
  useEffect(() => {
    const seatsData = {};
    rows.forEach(row => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const seatId = `${row}${i}`;
        // Randomly mark some seats as booked (~30% booked)
        seatsData[seatId] = Math.random() > 0.7 ? 'booked' : 'available';
      }
    });
    setSeats(seatsData);
  }, []);

  const handleSeatClick = (seatId) => {
    if (seats[seatId] === 'booked') return;

    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }
    onSeatsSelected(selectedSeats);
  };

  const totalPrice = movie.priceINR * selectedSeats.length;

  return (
    <div className="seats-page">
      <div className="seats-container">
        <button className="back-btn" onClick={onCancel}>← Back</button>

        <div className="seats-header">
          <h1>🎬 Select Your Seats</h1>
          <p className="movie-info">{movie.emoji} {movie.title} ({movie.genre})</p>
        </div>

        <div className="seats-content">
          <div className="seats-grid">
            <div className="screen-label">🎥 SCREEN 🎥</div>
            
            <div className="seats-layout">
              {rows.map(row => (
                <div key={row} className="seat-row">
                  <div className="row-label">{row}</div>
                  <div className="seats-in-row">
                    {Array.from({ length: seatsPerRow }).map((_, index) => {
                      const seatId = `${row}${index + 1}`;
                      const status = seats[seatId];
                      const isSelected = selectedSeats.includes(seatId);

                      return (
                        <button
                          key={seatId}
                          className={`seat ${status} ${isSelected ? 'selected' : ''}`}
                          onClick={() => handleSeatClick(seatId)}
                          disabled={status === 'booked'}
                          title={seatId}
                        >
                          {seatId}
                        </button>
                      );
                    })}
                  </div>
                  <div className="row-label">{row}</div>
                </div>
              ))}
            </div>

            <div className="legend">
              <div className="legend-item">
                <div className="seat available"></div>
                <span>Available</span>
              </div>
              <div className="legend-item">
                <div className="seat selected"></div>
                <span>Selected</span>
              </div>
              <div className="legend-item">
                <div className="seat booked"></div>
                <span>Booked</span>
              </div>
            </div>
          </div>

          <div className="seats-summary">
            <h2>Booking Summary</h2>
            
            <div className="movie-detail">
              <span className="detail-label">Movie:</span>
              <span className="detail-value">{movie.title}</span>
            </div>

            <div className="movie-detail">
              <span className="detail-label">Genre:</span>
              <span className="detail-value">{movie.genre}</span>
            </div>

            <div className="selected-seats-box">
              <h3>Selected Seats:</h3>
              {selectedSeats.length > 0 ? (
                <div className="selected-seats-list">
                  {selectedSeats.sort().map(seat => (
                    <span key={seat} className="seat-badge">
                      {seat}
                      <button 
                        className="remove-seat"
                        onClick={() => handleSeatClick(seat)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="no-seats">No seats selected yet</p>
              )}
            </div>

            <div className="total-tickets">
              <span>Total Tickets:</span>
              <span className="ticket-count">{selectedSeats.length}</span>
            </div>

            <div className="price-breakdown">
              <div className="price-row">
                <span>Price per ticket:</span>
                <span>₹ {movie.priceINR}</span>
              </div>
              <div className="price-row">
                <span>Number of tickets:</span>
                <span>{selectedSeats.length}</span>
              </div>
              <div className="price-row total">
                <span>Total Amount:</span>
                <span className="total-price">₹ {totalPrice}</span>
              </div>
            </div>

            <button 
              className="proceed-btn"
              onClick={handleProceed}
              disabled={selectedSeats.length === 0}
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeatsPage;
