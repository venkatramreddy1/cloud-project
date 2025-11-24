import { useState } from 'react';
import '../styles/StatesPage.css';

function StatesPage({ user, onLogout, onSelectState, onViewBookings, bookingCount }) {
  const [movies] = useState([
    {
      id: 1,
      title: 'The Cosmic Adventure',
      year: 2024,
      genre: 'Sci-Fi',
      rating: 4.8,
      priceINR: 649,
      description: 'An epic journey through space and time.',
      emoji: '🚀',
      state: 'Mumbai',
      languages: ['Hindi', 'English'],
      image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAFwAXAMBIgACEQEDEQH/xAAbAAACAwEBAQAAAAAAAAAAAAADBAECBQYAB//EADcQAAIBAwMBBgMFBwUAAAAAAAECAwAEERIhMQUTIkFRYXEUMoEGI6Gx8RUzQlJykdGCksHh8P/EABoBAAMBAQEBAAAAAAAAAAAAAAIDBAUBAAb/xAAlEQACAgICAQMFAQAAAAAAAAAAAQIDESEEEjETQWEiMlGB8RT/2gAMAwEAAhEDEQA/APjqiip4VVaIo8qahMmGUaufKvBPGvJ6etWFNwKyQADUqPA8VcLgjPjXtuDXQclSKsgyanGeauq472DjNewC2U43NewNsVJ43qN1I8xXThDp5UFgc0Uuw8NqrkUISFgoDb1dRivd3HzHJ9K97b0A1suD3aspxQ/TwoqjIzRoBmh0vp03U7jsY2SNFGqSeQ4SJc/Mx9yPfNVMvRUlliaW+cLq0ToqBXI47h3A/wBX9qp1OZ7boVnbJ3ReSPPIR/EqHQg9gdZrMtLUTSqrNgE8jwpU7MDqqew+jJKA0bEj1GKtnu4o1pZfCPJDcODHLEZInU5ywzj+/wDyK9HAzMF4NNql3jlE/Ir9GfVgMZxXmTanRYygFsbD8aXkjKkjFNcGhCmn4FyuaoUGTmmuzO59POqlMnJ5oGhiZnKuSAPHbmitG0MrxyKVdCVZT4EHFMvaNEM/EWx2B2eqvbyRDBMJwB8rAjcZHFJQ5sXA3zinbKCF9b3E3YwxLqd9Or2AHiScAD/FACOQNhknyohGbG4ThtaYCjnnNFnCOLbFb6e3nTEYlzGcRs7AYH9Ph581PTZo0u1Euti2N2V2V2V2V2V2V2V2VuV2V2V2V2V2V2V2V2V2V2V2V2V2V2V2V2V2V2VBF//Z'
    },
    {
      id: 2,
      title: 'Mystery in the Dark',
      year: 2024,
      genre: 'Thriller',
      rating: 4.5,
      priceINR: 599,
      description: 'A gripping tale of secrets and suspense.',
      emoji: '🕵️',
      state: 'Delhi',
      languages: ['Hindi', 'English', 'Punjabi'],
      image: 'data:image/jpeg;base64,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'
    },
    {
      id: 3,
      title: 'Love Under the Stars',
      year: 2024,
      genre: 'Romance',
      rating: 4.7,
      priceINR: 549,
      description: 'A beautiful love story unfolds beneath the stars.',
      emoji: '💕',
      state: 'Bangalore',
      languages: ['Tamil', 'Telugu', 'English'],
      image: 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIALcAeAMBIgACEQEDEQH/xAAbAAABBQEBAAAAAAAAAAAAAAAFAAIDBAYBB//EADwQAAIBAwMCAwcBBgUDBQAAAAECAwAEERIhMQUTIkFRFCJhcYGRoTIjQlLB0fAHFWKx4SQzcjSCosLx/8QAGQEAAwEBAQAAAAAAAAAAAAAAAQIDBAAF/8QAIhEAAgIDAAIDAAMAAAAAAAAAAAECEQMSIQQxIkFREzKh/9oADAMBAAIRAxEAPwAvSzSrlKTO1w0qVE45nArm4eoohp8mGWO3hje5lkCo7ruCDp06Z+PNE476e71W5aKRjbQj9nGOjEcKceuefpXHGdzTWNG2060T2mZ/MaIbygDcqFO0E+uW4A9Aac2k26yW8LB/MZwJPe7KgZ/lyQB864FFLw9Z299qJW9YiAKSQDjPHqOnrVHVktor+eOycvAGARm78c/miV5dSWmpXDQojSTpskDruBLYJwPqPKltRv2nsRHt2iZg230QcD7nJ+QFLoMuEfhmRYbi4upcNMFCoT1y3WtKLg9GJLd/hWO007b1CenLH4kdK0iEke8ajlj8rN+BxUAis2e9CvEd68Eds0R98uc47gCn+btPWhPiB/N9nH8O7+VDHD5D5J6xtBSG4W5003UOPMiZSCeoUHJH2z9qVCdBkOZbRidkqMPrSq7xIwvyG5NsJLJIQRDiJP4urGiVrhYkBDSNt6s1KlTmcfPPKIWDAY+fxqmhyQe5HrSpVxxTv0CXbt6gH8UrGTYJX5OCOK7SohKF5cN7QXHB4IxUbMTL5nUugzn4UqVE4VraecyoMAEZJ9Bnmo7k+ZM7EADOFA7DsPtilSoL2OhWaj2uI5P6qNXL+Ugxycd6VKlmrY8JtOkUDdMT0FQ3o85FlB6cEHtXaVcl0pkk3EgtGaG5jkTGVzxSpUqejKf/9k='
    },
    {
      id: 4,
      title: 'Dragon Quest',
      year: 2024,
      genre: 'Fantasy',
      rating: 4.9,
      priceINR: 699,
      description: 'Adventure awaits in a magical kingdom.',
      emoji: '🐉',
      state: 'Kolkata',
      languages: ['Bengali', 'Hindi', 'English']
    },
    {
      id: 5,
      title: 'Laugh Out Loud',
      year: 2024,
      genre: 'Comedy',
      rating: 4.6,
      priceINR: 499,
      description: 'The funniest film of the year guaranteed.',
      emoji: '😂',
      state: 'Chennai',
      languages: ['Tamil', 'English']
    }
  ]);

  return (
    <div className="states-page">
      <div className="header">
        <div className="header-left">
          <h1>🎬 Cinema Click</h1>
          <div className="nav-links">
            <a href="#home">Home</a>
            <button onClick={onViewBookings}>My Bookings</button>
          </div>
        </div>
        <div className="header-right">
          <span className="user-info">👤 {user.name}</span>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="now-showing">
        <h2>Now Showing</h2>
      </div>

      <div className="movies-grid">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="movie-poster-card"
            onClick={() => onSelectState(movie.state)}
          >
            <div className="movie-poster">
              {movie.image ? (
                <img src={movie.image} alt={movie.title} />
              ) : (
                <div className="poster-emoji">{movie.emoji}</div>
              )}
            </div>
            <div className="poster-info">
              <h3>{movie.title}</h3>
              <p className="state-badge">📍 {movie.state}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatesPage;
