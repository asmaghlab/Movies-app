import React, { useState } from 'react';
import StarRating from './StarRating';

const MovieForm = ({ movie, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: movie?.title || '',
    overview: movie?.overview || '',
    poster_path: movie?.poster_path || '',
    genres: movie?.genres || [],
    vote_average: movie?.vote_average || 0,
    in_theaters: movie?.in_theaters || false
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const genreOptions = ['Drama', 'Crime', 'Action', 'Comedy', 'Sci-Fi', 'Thriller', 'Adventure', 'Fantasy'];

  const hasChanged = movie && (
    formData.title !== movie.title ||
    formData.overview !== movie.overview ||
    formData.poster_path !== movie.poster_path ||
    formData.vote_average !== movie.vote_average ||
    formData.in_theaters !== movie.in_theaters ||
    JSON.stringify(formData.genres) !== JSON.stringify(movie.genres)
  );

  const handleGenreToggle = (genre) => {
    setFormData({
      ...formData,
      genres: formData.genres.includes(genre)
        ? formData.genres.filter(g => g !== genre)
        : [...formData.genres, genre]
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.overview.trim()) newErrors.overview = 'Overview is required';
    if (!formData.genres.length) newErrors.genres = 'Select at least one genre';
    if (!formData.vote_average || formData.vote_average <= 0) newErrors.vote_average = 'Select a rating';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onSave(formData);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(5px)',
        zIndex: 1050
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '550px',
          width: '90%',
          maxHeight: '95vh',
          background: 'rgba(28, 31, 38, 0.35)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(88, 166, 255, 0.4)',
          borderRadius: '24px',
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        <h4 className="text-white mb-4 fw-bold">
          {movie ? '✏️ Edit Movie' : '➕ Add New Movie'}
        </h4>

        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            paddingRight: '6px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none'
          }}
        >
          <style>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          <div className="mb-4">
            <label className="form-label text-white fw-bold">Movie Title</label>
            <input
              className="form-control input-dark"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
            {errors.title && <small className="text-danger">{errors.title}</small>}
          </div>

          <div className="mb-4">
            <label className="form-label text-white fw-bold">Overview</label>
            <textarea
              className="form-control input-dark"
              rows="3"
              value={formData.overview}
              onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
            />
            {errors.overview && <small className="text-danger">{errors.overview}</small>}
          </div>

          <div className="mb-4">
            <label className="form-label text-white fw-bold">Poster URL</label>
            <input
              className="form-control input-dark"
              value={formData.poster_path}
              onChange={(e) => setFormData({ ...formData, poster_path: e.target.value })}
            />
          </div>

          <div className="mb-4">
            <label className="form-label text-white fw-bold mb-2">Genres</label>
            <div className="d-flex flex-wrap gap-2">
              {genreOptions.map(g => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGenreToggle(g)}
                  className={`btn ${formData.genres.includes(g) ? 'btn-primary' : 'btn-outline-primary'}`}
                >
                  {g}
                </button>
              ))}
            </div>
            {errors.genres && <div className="text-danger mt-2">{errors.genres}</div>}
          </div>

          <div >
            <label className="form-label text-white fw-bold ">Rating (1–10)</label>
            <StarRating 
              rating={Math.round(formData.vote_average / 2)}
              onRate={(r) => setFormData({ ...formData, vote_average: r * 2 })}
            />
            {errors.vote_average && <small className="text-danger">{errors.vote_average}</small>}
          </div>

          <div className="d-flex align-items-center gap-2 mb-3">
            <input
              type="checkbox"
              checked={formData.in_theaters}
              onChange={(e) => setFormData({ ...formData, in_theaters: e.target.checked })}
              style={{ width: '18px', height: '18px' }}
            />
            <span className="text-white fw-bold">In Theaters</span>
          </div>
        </div>

        <div className="d-flex gap-3">
          <button onClick={onClose} className="btn btn-outline-secondary flex-grow-1">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || (movie && !hasChanged)}
            className="btn btn-primary flex-grow-1"
          >
            {loading ? 'Loading...' : movie ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieForm;
