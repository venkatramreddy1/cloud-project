import { useState } from 'react';
import '../styles/MoviesPage.css';

function MoviesPage({ user, onLogout, onBuyTicket, onViewBookings, bookingCount }) {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedState, setSelectedState] = useState('All');
  const [movies] = useState([
    {
      id: 1,
      title: 'The Cosmic Adventure',
      year: 2024,
      genre: 'Sci-Fi',
      rating: 4.8,
      priceINR: 250,
      description: 'An epic journey through space and time.',
      emoji: '🚀',
      state: 'Mumbai',
      theater: 'PVR Cinemas Downtown',
      languages: ['Hindi', 'English', 'Marathi', 'Gujarati'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImNvc21pYyIgY3g9IjUwJSIgY3k9IjUwJSIgcj0iNjAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAxRjNEO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAwMDA4QjtzdG9wLW9wYWNpdHk6MSIgLz48L3JhZGlhbEdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNjb3NtaWMpIi8+PGNpcmNsZSBjeD0iMjAwIiBjeT0iMTAwIiByPSI0MCIgZmlsbD0iI0ZGRkYwMCIgb3BhY2l0eT0iMC45Ii8+PGNpcmNsZSBjeD0iMzAwIiBjeT0iMTUwIiByPSIyNSIgZmlsbD0iI0ZGRkYwMCIgb3BhY2l0eT0iMC43Ii8+PGNpcmNsZSBjeD0iMTUwIiBjeT0iMjUwIiByPSIyMCIgZmlsbD0iI0ZGRkYwMCIgb3BhY2l0eT0iMC42Ii8+PHBvbHlnb24gcG9pbnRzPSIyMDAsMzAwIDI0MCwyNjAgMjQwLDM0MCAxNjAsMzQwIDE2MCwyNjAiIGZpbGw9IiNGRjAwMDAiIG9wYWNpdHk9IjAuOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNjUlIiBmb250LXNpemU9IjMyIiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZHk9Ii4zZW0iPkNPU01JQyBBRFZFTlRVUkU8L3RleHQ+PC9zdmc+'
    },
    {
      id: 2,
      title: 'Mystery in the Dark',
      year: 2024,
      genre: 'Thriller',
      rating: 4.5,
      priceINR: 250,
      description: 'A gripping tale of secrets and suspense.',
      emoji: '🕵️',
      state: 'Delhi',
      theater: 'INOX Leisure Square',
      languages: ['Hindi', 'English', 'Punjabi', 'Urdu'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0iIzExMTExMSIvPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzYxIiBmaWxsPSIjMjIyMjIyIi8+PHJlY3Qgd2lkdGg9IjE2MCIgaGVpZ2h0PSI1MCIgeD0iMTIwIiB5PSIyODAiIGZpbGw9IiNGRjAwMDAiIG9wYWNpdHk9IjAuNyIvPjxyZWN0IHdpZHRoPSIxMjAiIGhlaWdodD0iODAiIHg9IjE0MCIgeT0iMjAwIiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjMiLz48dGV4dCB4PSI1MCUiIHk9IjYwJSIgZm9udC1zaXplPSIyOCIgZmlsbD0iI0ZGMDAwMCIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZHk9Ii4zZW0iPk1ZVEVSVSBJO0VSWURBUks8L3RleHQ+PC9zdmc+'
    },
    {
      id: 3,
      title: 'Love Under the Stars',
      year: 2024,
      genre: 'Romance',
      rating: 4.7,
      priceINR: 250,
      description: 'A beautiful love story unfolds beneath the stars.',
      emoji: '💕',
      state: 'Bangalore',
      theater: 'Cinepolis Forum Mall',
      languages: ['Tamil', 'Telugu', 'English', 'Kannada', 'Malayalam'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImxvdmVHcmFkIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRkYxNDkzO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I0ZGMDcyODtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNsb3ZlR3JhZCkiLz48Y2lyY2xlIGN4PSIxNTAiIGN5PSIyMzAiIHI9IjYwIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC44Ii8+PHBvbHlnb24gcG9pbnRzPSIyMDAsMjAwIDIzMCwyNTAgMjAwLDI5MCAxNzAsMjUwIiBmaWxsPSIjRkZGRkZGIi8+PHRleHQgeD0iNTAlIiB5PSI2MCUiIGZvbnQtc2l6ZT0iMjgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1mYW1pbHk9IkFyaWFsIiBkeT0iLjNlbSI+TE9WRSBVTkRFUiBTVEFSUzwvdGV4dD48L3N2Zz4='
    },
    {
      id: 4,
      title: 'Dragon Quest',
      year: 2024,
      genre: 'Fantasy',
      rating: 4.9,
      priceINR: 250,
      description: 'Adventure awaits in a magical kingdom.',
      emoji: '🐉',
      state: 'Hyderabad',
      theater: 'Aditya Cinemas',
      languages: ['Telugu', 'Hindi', 'English', 'Marathi'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImRyYWdvblBhbCIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAwMjg4RDtzdG9wLW9wYWNpdHk6MSIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMxMTEwMDM7c3RvcC1vcGFjaXR5OjEiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSI3MjIiIGZpbGw9InVybCgjZHJhZ29uUGFsKSIvPjxwb2x5Z29uIHBvaW50cz0iMjAwLDEwMCAyNjAsMjAwIDI0MCwzMjAgMjAwLDM1MCAxNjAsMzIwIDE0MCwyMDAgMTMwLDEwMCIgZmlsbD0iI0ZGQzMwMCIgb3BhY2l0eT0iMC45Ii8+PHBvbHlnb24gcG9pbnRzPSIyMDAsMjcwIDIzMCwyNjAgMjQwLDI5MCIgZmlsbD0iIzAwRkYwMCIvPjx0ZXh0IHg9IjUwJSIgeT0iNjUlIiBmb250LXNpemU9IjI2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZHk9Ii4zZW0iPkRSQUdPTiBRVUVTVDwvdGV4dD48L3N2Zz4='
    },
    {
      id: 5,
      title: 'Laugh Out Loud',
      year: 2024,
      genre: 'Comedy',
      rating: 4.6,
      priceINR: 250,
      description: 'The funniest film of the year guaranteed.',
      emoji: '😂',
      state: 'Chennai',
      theater: 'Sathyam Cinemas',
      languages: ['Tamil', 'English', 'Telugu', 'Kannada'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0iI0ZGQzMwMCIvPjxjaXJjbGUgY3g9IjEyMCIgY3k9IjE2MCIgcj0iMjUiIGZpbGw9IiMwMDAwMDAiIG9wYWNpdHk9IjAuOCIvPjxjaXJjbGUgY3g9IjI4MCIgY3k9IjE2MCIgcj0iMjUiIGZpbGw9IiMwMDAwMDAiIG9wYWNpdHk9IjAuOCIvPjxwYXRoIGQ9Ik0gMTUwIDI4MCBRIDIwMCAzNTAgMjUwIDI4MCIgc3Ryb2tlPSIjMDAwMDAwIiBzdHJva2Utd2lkdGg9IjgiIGZpbGw9Im5vbmUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjx0ZXh0IHg9IjUwJSIgeT0iNjAlIiBmb250LXNpemU9IjI2IiBmaWxsPSIjMDAwMDAwIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1mYW1pbHk9IkFyaWFsIiBkeT0iLjNlbSI+TEFVR0ggT1VUIFDPVRA8L3RleHQ+PC9zdmc+'
    },
    {
      id: 6,
      title: 'The Lunar Legacy',
      year: 2024,
      genre: 'Sci-Fi/Adventure',
      rating: 4.8,
      priceINR: 250,
      description: 'A team of astronauts discovers an ancient anomaly on the moon.',
      emoji: '🌙',
      state: 'Maharashtra',
      theater: 'PVR Cinemas Pune',
      languages: ['English', 'Hindi', 'Marathi', 'Gujarati'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Imx1bmFyIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAxRjMwO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAwMDkzQjtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNsdW5hcikiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjEyMCIgcj0iNjAiIGZpbGw9IiNGRkYiIG9wYWNpdHk9IjAuOSIvPjxjaXJjbGUgY3g9IjMwMCIgY3k9IjU0MCIgcj0iNDUiIGZpbGw9IiNGRkYiIG9wYWNpdHk9IjAuNiIvPjx0ZXh0IHg9IjUwJSIgeT0iNjAlIiBmb250LXNpemU9IjI2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZHk9Ii4zZW0iPiBUaGUgTHVuYXIgTGVnYWN5PC90ZXh0Pjwvc3ZnPg=='
    },
    {
      id: 7,
      title: 'Epic Adventure',
      year: 2024,
      genre: 'Adventure/Action',
      rating: 4.7,
      priceINR: 250,
      description: 'An extraordinary journey filled with thrilling adventures and heroic battles.',
      emoji: '⚔️',
      state: 'Goa',
      theater: 'Cinepolis Panaji',
      languages: ['English', 'Hindi', 'Marathi', 'Konkani', 'Kannada'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImVwaWMiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNGRjYyMDA7c3RvcC1vcGFjaXR5OjEiIC8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojQzAwMDAwO3N0b3Atb3BhY2l0eToxIiAvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNzIyIiBmaWxsPSJ1cmwoI2VwaWMpIi8+PHBvbHlnb24gcG9pbnRzPSIyMDAsMTUwIDI1MCwyODAgMjAwLDMyMCAxNTAsMjgwIiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjkiLz48Y2lyY2xlIGN4PSIxMDAiIGN5PSI0NTAiIHI9IjMwIiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjciLz48cmVjdCB3aWR0aD0iNjAiIGhlaWdodD0iMTIwIiB4PSIyNzAiIHk9IjM1MCIgZmlsbD0iIzY2MzMwMCIgb3BhY2l0eT0iMC42Ii8+PHRleHQgeD0iNTAlIiB5PSI2MCUiIGZvbnQtc2l6ZT0iMjgiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1mYW1pbHk9IkFyaWFsIiBkeT0iLjNlbSI+RVBJQyBBRFZFTlRVUkU8L3RleHQ+PC9zdmc+'
    },
    {
      id: 8,
      title: 'Kanthara',
      year: 2022,
      genre: 'Drama/Thriller',
      rating: 4.8,
      priceINR: 250,
      description: 'A gripping drama exploring themes of tradition, rebellion and justice.',
      emoji: '🎭',
      state: 'Karnataka',
      theater: 'INOX Orion Mall',
      languages: ['Kannada', 'Hindi', 'Tamil', 'Telugu', 'English', 'Malayalam'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cmFkaWFsR3JhZGllbnQgaWQ9ImthbnRoYXJhIiBjeD0iNTAlIiBjeT0iNTAlIiByPSI3MCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMzMzMzMzM7c3RvcC1vcGFjaXR5OjEiIC8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwMDAwO3N0b3Atb3BhY2l0eToxIiAvPjwvcmFkaWFsR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNzIyIiBmaWxsPSJ1cmwoI2thbnRoYXJhKSIvPjxyZWN0IHdpZHRoPSIxNjAiIGhlaWdodD0iMjAwIiB4PSI3MCIgeT0iMjAwIiBmaWxsPSIjODg2NjMzIiBvcGFjaXR5PSIwLjciLz48cmVjdCB3aWR0aD0iMTYwIiBoZWlnaHQ9IjIwMCIgeD0iMjcwIiB5PSIyMDAiIGZpbGw9IiM2NjMzMzMiIG9wYWNpdHk9IjAuNyIvPjx0ZXh0IHg9IjUwJSIgeT0iNjAlIiBmb250LXNpemU9IjI0IiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1mYW1pbHk9IkFyaWFsIiBkeT0iLjNlbSI+S0FOVEhBUkE8L3RleHQ+PC9zdmc+'
    },
    {
      id: 9,
      title: 'Bengal Blues',
      year: 2024,
      genre: 'Musical/Drama',
      rating: 4.6,
      priceINR: 250,
      description: 'A soulful journey through music and memories in Bengal.',
      emoji: '🎵',
      state: 'Kolkata',
      theater: 'Cinepolis Southern Avenue',
      languages: ['Bengali', 'Hindi', 'English', 'Assamese'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImJsdWVzIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDMwMDI5O3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAwMDY0ZjtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNibHVlcykiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjEyMCIgcj0iNTAiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuOSIvPjxjaXJjbGUgY3g9IjMyMCIgY3k9IjYwMCIgcj0iNDAiIGZpbGw9IiNGRkE1MDAiIG9wYWNpdHk9IjAuNyIvPjxyZWN0IHdpZHRoPSI4MCIgaGVpZ2h0PSIyNTAiIHg9IjE2MCIgeT0iMzAwIiBmaWxsPSIjRkZDMzAwIiBvcGFjaXR5PSIwLjYiLz48dGV4dCB4PSI1MCUiIHk9IjYwJSIgZm9udC1zaXplPSIyNiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LWZhbWlseT0iQXJpYWwiIGR5PSIuM2VtIj5CRU5HQUwgQkxVRVM8L3RleHQ+PC9zdmc+'
    },
    {
      id: 10,
      title: 'Telangana Dreams',
      year: 2024,
      genre: 'Romance',
      rating: 4.7,
      priceINR: 250,
      description: 'A modern love story set against the backdrop of Telangana.',
      emoji: '💖',
      state: 'Hyderabad',
      theater: 'Prasads IMAX',
      languages: ['Telugu', 'Hindi', 'English'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImRyZWFtIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRkYwMDQwO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I0ZGNDUwMDtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNkcmVhbSkiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwMCIgcj0iNDUiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuOCIvPjxwb2x5Z29uIHBvaW50cz0iMjAwLDI1MCAyNDAsNDAwIDIwMCw0NTAgMTYwLDQwMCIgZmlsbD0iI0ZGRkZGRiIgb3BhY2l0eT0iMC45Ii8+PHRleHQgeD0iNTAlIiB5PSI2MCUiIGZvbnQtc2l6ZT0iMjYiIGZpbGw9IiNGRkZGRkYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LWZhbWlseT0iQXJpYWwiIGR5PSIuM2VtIj5URUxBTkdBTkEgRFJFQU1TPC90ZXh0Pjwvc3ZnPg=='
    },
    {
      id: 11,
      title: 'Mumbai Nights',
      year: 2024,
      genre: 'Thriller',
      rating: 4.8,
      priceINR: 250,
      description: 'A thrilling crime mystery unfolding in the streets of Mumbai.',
      emoji: '🌙',
      state: 'Mumbai',
      theater: 'Inox Pantaloons',
      languages: ['Hindi', 'English', 'Marathi'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9Im5pZ2h0cyIgeDE9IjAlIiB5MT0iMCUiIHgyPSIxMDAlIiB5Mj0iMTAwJSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3R5bGU9InN0b3AtY29sb3I6IzAwMDAwMDtzdG9wLW9wYWNpdHk6MSIgLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMzMzMzMzM7c3RvcC1vcGFjaXR5OjEiIC8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjQwMCIgaGVpZ2h0PSI3MjIiIGZpbGw9InVybCgjbmlnaHRzKSIvPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSIxNjAiIHg9IjU0MCIgeT0iMjAiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuNiIvPjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSIxNjAiIHg9IjMyMCIgeT0iNDMwIiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjciLz48Y2lyY2xlIGN4PSIyMDAiIGN5PSI2MjAiIHI9IjQwIiBmaWxsPSIjRkZEMDAwIiBvcGFjaXR5PSIwLjUiLz48dGV4dCB4PSI1MCUiIHk9IjYwJSIgZm9udC1zaXplPSIyNiIgZmlsbD0iI0ZGRkZGRiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZHk9Ii4zZW0iPk1VTUJBSSBOSUdIVFM8L3RleHQ+PC9zdmc+'
    },
    {
      id: 12,
      title: 'Delhi Express',
      year: 2024,
      genre: 'Action',
      rating: 4.6,
      priceINR: 250,
      description: 'An action-packed adventure across the capital city.',
      emoji: '🚂',
      state: 'Delhi',
      theater: 'PVR Select Citywalk',
      languages: ['Hindi', 'English', 'Punjabi'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImV4cHJlc3MiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiMzMDAwMzA7c3RvcC1vcGFjaXR5OjEiIC8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMDAwNjMwO3N0b3Atb3BhY2l0eToxIiAvPjwvbGluZWFyR3JhZGllbnQ+PC9kZWZzPjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iNzIyIiBmaWxsPSJ1cmwoI2V4cHJlc3MpIi8+PHJlY3Qgd2lkdGg9IjEyMCIgaGVpZ2h0PSIxMjAiIHg9IjE0MCIgeT0iMjUwIiBmaWxsPSIjRkYwMDAwIiBvcGFjaXR5PSIwLjgiLz48Y2lyY2xlIGN4PSI4MCIgY3k9IjMyMCIgcj0iMzAiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuOCIvPjxjaXJjbGUgY3g9IjMyMCIgY3k9IjMyMCIgcj0iMzAiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNjAlIiBmb250LXNpemU9IjI2IiBmaWxsPSJ3aGl0ZSIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZm9udC13ZWlnaHQ9ImJvbGQiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZHk9Ii4zZW0iPkRFTEhJIEVYUFJFU1M8L3RleHQ+PC9zdmc+'
    },
    {
      id: 13,
      title: 'Chennai Charm',
      year: 2024,
      genre: 'Comedy/Drama',
      rating: 4.5,
      priceINR: 250,
      description: 'A delightful family drama set in the vibrant city of Chennai.',
      emoji: '🎬',
      state: 'Chennai',
      theater: 'Prasads Imax',
      languages: ['Tamil', 'Telugu', 'English'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImNoYXJtIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojRkYzMzAwO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6I0ZGOTAwMDtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNjaGFybSkiLz48Y2lyY2xlIGN4PSI2MCIgY3k9IjEwMCIgcj0iNDUiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuOCIvPjxjaXJjbGUgY3g9IjMwMCIgY3k9IjQwMCIgcj0iNTAiIGZpbGw9IiNGRkZGRkYiIG9wYWNpdHk9IjAuNiIvPjxyZWN0IHdpZHRoPSI4MCIgaGVpZ2h0PSIxMjAiIHg9IjE2MCIgeT0iNTAwIiBmaWxsPSIjRkZGRkZGIiBvcGFjaXR5PSIwLjQiLz48dGV4dCB4PSI1MCUiIHk9IjYwJSIgZm9udC1zaXplPSIyNiIgZmlsbD0id2hpdGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtd2VpZ2h0PSJib2xkIiBmb250LWZhbWlseT0iQXJpYWwiIGR5PSIuM2VtIj5DSEVOTkFJIENIQVJNPC90ZXh0Pjwvc3ZnPg=='
    },
    {
      id: 14,
      title: 'Bangalore Steel Heart',
      year: 2024,
      genre: 'Sci-Fi',
      rating: 4.7,
      priceINR: 250,
      description: 'A futuristic sci-fi adventure in the Silicon Valley of India.',
      emoji: '🤖',
      state: 'Bangalore',
      theater: 'IMAX Bangalore',
      languages: ['Kannada', 'Telugu', 'English', 'Hindi'],
      image: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9InN0ZWVsIiB4MT0iMCUiIHkxPSIwJSIgeDI9IjEwMCUiIHkyPSIxMDAlIj48c3RvcCBvZmZzZXQ9IjAlIiBzdHlsZT0ic3RvcC1jb2xvcjojMzMzMzMzO3N0b3Atb3BhY2l0eToxIiAvPjxzdG9wIG9mZnNldD0iMTAwJSIgc3R5bGU9InN0b3AtY29sb3I6IzExMTExMTtzdG9wLW9wYWNpdHk6MSIgLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjcyMiIgZmlsbD0idXJsKCNzdGVlbCkiLz48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjIwMCIgeD0iMTUwIiB5PSIyNTAiIGZpbGw9IiM2NjY2NjYiIG9wYWNpdHk9IjAuOCIvPjxjaXJjbGUgY3g9IjEyMCIgY3k9IjE1MCIgcj0iMzUiIGZpbGw9IiNGRkQwMDAiIG9wYWNpdHk9IjAuNyIvPjxjaXJjbGUgY3g9IjI4MCIgY3k9IjU1MCIgcj0iNDAiIGZpbGw9IiMwMEZGRkYiIG9wYWNpdHk9IjAuOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNjAlIiBmb250LXNpemU9IjI0IiBmaWxsPSIjMDBGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXdlaWdodD0iYm9sZCIgZm9udC1mYW1pbHk9IkFyaWFsIiBkeT0iLjNlbSI+QkFOR0FMT1JFIFNURUVMIEhFQVJUPC90ZXh0Pjwvc3ZnPg=='
    }
  ]);

  if (selectedMovie) {
    return (
      <div className="movies-page">
        <div className="header">
          <div className="header-left">
            <h1>🎬 Cinema Click</h1>
          </div>
          <div className="nav-links">
            <button onClick={() => setSelectedMovie(null)}>← Back to Movies</button>
            <button onClick={onViewBookings}>My Bookings ({bookingCount})</button>
            <button onClick={onLogout}>🏠 Home</button>
            <button onClick={onLogout}>Logout</button>
          </div>
        </div>

        <div className="now-showing">
          <h2>Movie Details</h2>
          <div className="detail-container">
            <div className="detail-poster" style={{
              backgroundImage: `url(${selectedMovie.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              minHeight: '400px',
              borderRadius: '15px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
            }} />
            
            <div className="detail-info">
              <h1 className="detail-title">{selectedMovie.title}</h1>
              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">Year:</span>
                  <span className="detail-value">{selectedMovie.year}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Genre:</span>
                  <span className="detail-value">{selectedMovie.genre}</span>
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">Rating:</span>
                  <span className="detail-value">
                    {'⭐'.repeat(Math.floor(selectedMovie.rating))} {selectedMovie.rating}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Price:</span>
                  <span className="detail-value">₹{selectedMovie.priceINR}</span>
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">Description:</span>
                  <span className="detail-value">{selectedMovie.description}</span>
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">State:</span>
                  <span className="detail-value">📍 {selectedMovie.state || 'N/A'}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Theater:</span>
                  <span className="detail-value">🎪 {selectedMovie.theater || 'N/A'}</span>
                </div>
              </div>

              <div className="detail-row">
                <div className="detail-item">
                  <span className="detail-label">Languages:</span>
                  <span className="detail-value">🗣️ {selectedMovie.languages?.join(', ') || 'N/A'}</span>
                </div>
              </div>

              <h3 className="shows-title">Show Times</h3>
              <div className="shows-grid">
                <div className="show-time">10:00 AM</div>
                <div className="show-time">02:00 PM</div>
                <div className="show-time">06:00 PM</div>
                <div className="show-time">10:00 PM</div>
              </div>

              <button 
                className="book-tickets-btn"
                onClick={() => onBuyTicket(selectedMovie)}
              >
                Book Tickets
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="movies-page">
      <div className="header">
        <div className="header-left">
          <h1>🎬 Cinema Click</h1>
          <p>Welcome, {user?.name}!</p>
        </div>
        <div className="nav-links">
          <button onClick={onViewBookings}>My Bookings ({bookingCount})</button>
          <button onClick={onLogout}>🏠 Home</button>
          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      <div className="now-showing">
        <h2>Now Showing</h2>
        <div className="state-filter">
          <label htmlFor="state-select">Select State: </label>
          <select 
            id="state-select"
            value={selectedState} 
            onChange={(e) => setSelectedState(e.target.value)}
            className="state-dropdown"
          >
            <option value="All">All States</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
            <option value="Kolkata">Kolkata</option>
            <option value="Chennai">Chennai</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Goa">Goa</option>
            <option value="Karnataka">Karnataka</option>
          </select>
        </div>
      </div>

      {selectedMovie ? (
        <div className="detail-view">Detail View</div>
      ) : (
        <div className="movies-container">
          {movies
            .filter(movie => selectedState === 'All' || movie.state === selectedState)
            .map((movie) => (
            <div 
              key={movie.id} 
              className="movie-card"
              onClick={() => setSelectedMovie(movie)}
            >
              <div className="movie-image">
                {movie.image ? (
                  <img src={movie.image} alt={movie.title} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                ) : (
                  movie.emoji
                )}
              </div>
              <div className="movie-content">
                <h2 className="movie-title">{movie.title}</h2>
                <p className="movie-year">Year: {movie.year}</p>
                <p className="movie-genre">📌 {movie.genre}</p>
                <p className="movie-theater">🎪 {movie.theater || 'N/A'}</p>
                <div className="movie-rating">
                  <span className="stars">{'⭐'.repeat(Math.floor(movie.rating))}</span>
                  <span className="rating-score">{movie.rating}</span>
                </div>
                <p className="movie-description">{movie.description}</p>
                <div className="movie-price">₹ {movie.priceINR}</div>
                <button 
                  className="buy-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBuyTicket(movie);
                  }}
                >
                  Buy Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MoviesPage;
