import './App.css';
import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import MoviesPage from './pages/MoviesPage';
import SeatsPage from './pages/SeatsPage';
import PaymentPage from './pages/PaymentPage';
import BookingConfirmation from './pages/BookingConfirmation';
import MyBookings from './pages/MyBookings';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [lastBooking, setLastBooking] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('movies');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  const handleBuyTicket = (movie) => {
    setSelectedMovie(movie);
    setSelectedSeats([]);
    setCurrentPage('seats');
  };

  const handleSeatsSelected = (seats) => {
    setSelectedSeats(seats);
    setCurrentPage('payment');
  };

  const handlePaymentSuccess = (bookingDetails) => {
    setLastBooking(bookingDetails);
    setBookings([...bookings, bookingDetails]);
    setCurrentPage('confirmation');
  };

  const handleViewMyBookings = () => {
    setCurrentPage('mybookings');
  };

  const handleBackToMovies = () => {
    setCurrentPage('movies');
  };

  return (
    <div className="App">
      {currentPage === 'login' && <LoginPage onLogin={handleLogin} />}
      {currentPage === 'movies' && (
        <MoviesPage 
          user={user} 
          onLogout={handleLogout}
          onBuyTicket={handleBuyTicket}
          onViewBookings={handleViewMyBookings}
          bookingCount={bookings.length}
        />
      )}
      {currentPage === 'seats' && (
        <SeatsPage 
          movie={selectedMovie}
          user={user}
          onSeatsSelected={handleSeatsSelected}
          onCancel={() => setCurrentPage('movies')}
        />
      )}
      {currentPage === 'payment' && (
        <PaymentPage 
          movie={selectedMovie}
          user={user}
          selectedSeats={selectedSeats}
          onSuccess={handlePaymentSuccess}
          onCancel={() => setCurrentPage('seats')}
        />
      )}
      {currentPage === 'confirmation' && (
        <BookingConfirmation 
          booking={lastBooking}
          onViewBookings={handleViewMyBookings}
          onBackToMovies={handleBackToMovies}
        />
      )}
      {currentPage === 'mybookings' && (
        <MyBookings 
          bookings={bookings}
          user={user}
          onBackToMovies={handleBackToMovies}
        />
      )}
    </div>
  );
}

export default App;

