import React, { useState, useEffect } from 'react';
import MovieCard from '../Components/MovieCard';
import MovieForm from '../Components/MovieForm';
import Toast from '../Components/Toast';
import { movieApi } from '../Api/movieApi';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [toast, setToast] = useState(null);
  const moviesPerPage = 6;

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Load movies (API + userMovies)
  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const apiMovies = await movieApi.getAllMovies();
        const userMovies = JSON.parse(localStorage.getItem('userMovies') || '[]');
        setMovies([...apiMovies, ...userMovies]);
      } catch (error) {
        console.error('Failed to load movies:', error);
        showToast('Failed to load movies', 'error');
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  const averageRating = movies.length > 0
    ? (movies.reduce((sum, m) => sum + (Number(m.vote_average) || 0), 0) / movies.length).toFixed(1)
    : 0;

  const allGenres = ['All'];
  movies.forEach(movie => {
    if (movie.genres && Array.isArray(movie.genres)) {
      movie.genres.forEach(genre => {
        if (!allGenres.includes(genre)) allGenres.push(genre);
      });
    }
  });

  let filteredMovies = movies;
  if (searchTerm) {
    filteredMovies = filteredMovies.filter(m =>
      m.title && m.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  if (selectedGenre !== 'All') {
    filteredMovies = filteredMovies.filter(m =>
      m.genres && Array.isArray(m.genres) && m.genres.includes(selectedGenre)
    );
  }

  const totalPages = Math.ceil(filteredMovies.length / moviesPerPage);
  const startIdx = (currentPage - 1) * moviesPerPage;
  const currentMovies = filteredMovies.slice(startIdx, startIdx + moviesPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedGenre]);

  // Save movie (Add or Edit)
  const handleSave = async (movieData) => {
    try {
      if (editingMovie) {
        // Edit movie
        let updatedMovie;
        if (editingMovie.isUserAdded) {
          // Update localStorage movie
          const userMovies = JSON.parse(localStorage.getItem('userMovies') || '[]');
          updatedMovie = { ...editingMovie, ...movieData };
          const newUserMovies = userMovies.map(m => m.id === editingMovie.id ? updatedMovie : m);
          localStorage.setItem('userMovies', JSON.stringify(newUserMovies));
          setMovies(movies.map(m => m.id === editingMovie.id ? updatedMovie : m));
        } else {
          // Update API movie
          updatedMovie = await movieApi.updateMovie(editingMovie.id, movieData);
          setMovies(movies.map(m => m.id === editingMovie.id ? updatedMovie : m));
        }
        showToast('Movie updated successfully!', 'success');
      } else {
        // Add new movie
        const newMovie = { ...movieData, id: Date.now(), isUserAdded: true };
        const userMovies = JSON.parse(localStorage.getItem('userMovies') || '[]');
        localStorage.setItem('userMovies', JSON.stringify([...userMovies, newMovie]));
        setMovies([...movies, newMovie]);
        showToast('Movie added successfully!', 'success');
      }
      setShowForm(false);
      setEditingMovie(null);
    } catch (error) {
      console.error('Error saving movie:', error);
      showToast('Failed to save movie', 'error');
    }
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setShowForm(true);
  };

  const handleDelete = async (id, isUserAdded) => {
    if (!window.confirm('Are you sure you want to delete this movie?')) return;
    try {
      if (isUserAdded) {
        // Delete from localStorage
        const userMovies = JSON.parse(localStorage.getItem('userMovies') || '[]');
        const newUserMovies = userMovies.filter(m => m.id !== id);
        localStorage.setItem('userMovies', JSON.stringify(newUserMovies));
      } else {
        // Delete from API
        await movieApi.deleteMovie(id);
      }
      setMovies(movies.filter(m => m.id !== id));
      showToast('Movie deleted successfully!', 'success');
    } catch (error) {
      console.error('Error deleting movie:', error);
      showToast('Failed to delete movie', 'error');
    }
  };

  if (loading) {
    return (
      <div className="dark-bg min-vh-100 d-flex align-items-center justify-content-center">
        <div className="text-white display-6">Loading movies...</div>
      </div>
    );
  }

  return (
    <div className="dark-bg min-vh-100 py-5">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-5 flex-wrap gap-3">
          <div className="text-white">
            <h4 className="mb-0 fw-bold" style={{ fontSize: '1.8rem' }}>🎬 Movies</h4>
            <p className="text-muted-custom mt-2 mb-0">
              Total: <span className="text-primary fw-bold">{movies.length}</span> | 
              Avg Rating: <span className="text-primary fw-bold">{averageRating}</span>
            </p>
          </div>
          <button 
            onClick={() => { setEditingMovie(null); setShowForm(true); }}
            className="btn btn-primary btn-lg"
            style={{ fontWeight: 600, borderRadius: '8px', color:'#0d1117' }}
          >
            ➕ Add Movie
          </button>
        </div>

        <div className="row mb-5 g-3">
          <div className="col-md-8">
            <input 
              type="text"
              placeholder="🔍 Search movies..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-control input-dark form-control-lg"
              style={{ borderRadius: '8px' }}
            />
          </div>
          <div className="col-md-4">
            <select 
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="form-select input-dark form-select-lg"
              style={{ borderRadius: '8px' }}
            >
              {allGenres.map(genre => <option key={genre} value={genre}>{genre}</option>)}
            </select>
          </div>
        </div>

        {currentMovies.length === 0 ? (
          <div className="text-white text-center py-5">
            <h5>{movies.length === 0 ? 'No movies in database. Click Add Movie to start!' : 'No movies found with current filters.'}</h5>
          </div>
        ) : (
          <div className="row g-4 mb-4">
            {currentMovies.map(movie => (
              <div key={movie.id} className="col-lg-4 col-md-6 col-sm-12">
                <MovieCard 
                  movie={movie} 
                  onEdit={handleEdit} 
                  onDelete={(id) => handleDelete(id, movie.isUserAdded)} 
                />
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="d-flex justify-content-center flex-wrap gap-2">
            <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1} className="btn btn-outline-primary">← Previous</button>
            {[...Array(totalPages)].map((_, i) => (
              <button key={i} onClick={() => setCurrentPage(i+1)} className={`btn ${currentPage === i+1 ? 'btn-primary' : 'btn-outline-primary'}`}>{i+1}</button>
            ))}
            <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages} className="btn btn-outline-primary">Next →</button>
          </nav>
        )}

        {showForm && (
          <MovieForm 
            movie={editingMovie}
            onClose={() => { setShowForm(false); setEditingMovie(null); }}
            onSave={handleSave}
          />
        )}

        {toast && (
          <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
        )}
      </div>
    </div>
  );
};

export default Movies;
