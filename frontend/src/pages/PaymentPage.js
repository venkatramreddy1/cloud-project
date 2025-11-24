import { useState } from 'react';
import '../styles/PaymentPage.css';

function PaymentPage({ movie, user, selectedSeats, onSuccess, onCancel }) {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  const totalPrice = movie.priceINR * selectedSeats.length;

  const handlePayment = (e) => {
    e.preventDefault();
    setError('');

    if (paymentMethod === 'card') {
      if (!cardNumber || !cardHolder || !expiryDate || !cvv) {
        setError('Please fill in all card details');
        return;
      }
      if (cardNumber.length !== 16) {
        setError('Card number must be 16 digits');
        return;
      }
    } else if (paymentMethod === 'upi') {
      if (!upiId) {
        setError('Please enter UPI ID');
        return;
      }
    }

    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      const bookingDetails = {
        id: 'BK' + Date.now(),
        movieTitle: movie.title,
        movieEmoji: movie.emoji,
        genre: movie.genre,
        seats: selectedSeats.sort(),
        totalPrice: totalPrice,
        paymentMethod: paymentMethod,
        bookingDate: new Date().toLocaleDateString(),
        bookingTime: new Date().toLocaleTimeString(),
        status: 'Confirmed'
      };
      onSuccess(bookingDetails);
    }, 2000);
  };

  return (
    <div className="payment-page">
      <div className="payment-container">
        <button className="back-btn" onClick={onCancel}>← Back</button>

        <h1>💳 Payment</h1>

        <div className="payment-content">
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="movie-summary">
              <span className="movie-emoji">{movie.emoji}</span>
              <div className="movie-details">
                <h3>{movie.title}</h3>
                <p>{movie.genre}</p>
              </div>
            </div>

            <div className="seats-section">
              <h3>Selected Seats:</h3>
              <div className="selected-seats-display">
                {selectedSeats.sort().map(seat => (
                  <span key={seat} className="seat-display">
                    {seat}
                  </span>
                ))}
              </div>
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
          </div>

          <div className="payment-form">
            <h2>Payment Method</h2>

            {error && <div className="error-message">{error}</div>}

            <div className="payment-methods">
              <label className={`method ${paymentMethod === 'card' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                💳 Credit/Debit Card
              </label>
              <label className={`method ${paymentMethod === 'upi' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="upi"
                  checked={paymentMethod === 'upi'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                📱 UPI
              </label>
              <label className={`method ${paymentMethod === 'wallet' ? 'active' : ''}`}>
                <input
                  type="radio"
                  value="wallet"
                  checked={paymentMethod === 'wallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                💰 Digital Wallet
              </label>
            </div>

            <form onSubmit={handlePayment}>
              {paymentMethod === 'card' && (
                <div className="form-fields">
                  <div className="form-group">
                    <label>Card Holder Name</label>
                    <input
                      type="text"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
                      placeholder="1234 5678 9012 3456"
                      maxLength="16"
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Expiry Date</label>
                      <input
                        type="text"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                        placeholder="MM/YY"
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
                        placeholder="123"
                        maxLength="3"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="form-fields">
                  <div className="form-group">
                    <label>UPI ID</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@upi"
                    />
                  </div>
                </div>
              )}

              {paymentMethod === 'wallet' && (
                <div className="form-fields">
                  <p className="wallet-info">Connected Wallets:</p>
                  <label className="wallet-option">
                    <input type="radio" name="wallet" defaultChecked />
                    <span>Google Pay</span>
                  </label>
                  <label className="wallet-option">
                    <input type="radio" name="wallet" />
                    <span>PayTM</span>
                  </label>
                  <label className="wallet-option">
                    <input type="radio" name="wallet" />
                    <span>PhonePe</span>
                  </label>
                </div>
              )}

              <button 
                type="submit" 
                className="pay-btn"
                disabled={processing}
              >
                {processing ? 'Processing...' : `Pay ₹ ${totalPrice}`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentPage;
