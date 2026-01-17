export const API_URL = 'https://69698a553a2b2151f845a4f3.mockapi.io/Movies/movies';

export const movieApi = {
  // Get all movies
  getAllMovies: async () => {
    try {
      console.log('Fetching movies from:', API_URL);
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();

      // Mark API movies with isUserAdded: false
      const moviesWithFlag = data.map(movie => ({
        ...movie,
        isUserAdded: false
      }));

      console.log('Movies fetched successfully:', moviesWithFlag);
      return moviesWithFlag;
    } catch (error) {
      console.error('Error in getAllMovies:', error);
      throw error;
    }
  },

  // Add new movie
  addMovie: async (movieData) => {
    try {
      // Automatically mark user-added movies
      const movieToAdd = { ...movieData, isUserAdded: true };
      console.log('Adding movie:', movieToAdd);

      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieToAdd)
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      console.log('Movie added successfully:', data);
      return data;
    } catch (error) {
      console.error('Error in addMovie:', error);
      throw error;
    }
  },

  // Update movie
  updateMovie: async (id, movieData) => {
    try {
      const updateUrl = `${API_URL}/${id}`;
      console.log('Updating movie at:', updateUrl, 'with data:', movieData);
      const response = await fetch(updateUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(movieData)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      console.log('Movie updated successfully:', data);
      return data;
    } catch (error) {
      console.error('Error in updateMovie:', error);
      throw error;
    }
  },

  // Delete movie
  deleteMovie: async (id) => {
    try {
      const deleteUrl = `${API_URL}/${id}`;
      console.log('Deleting movie at:', deleteUrl);
      const response = await fetch(deleteUrl, { method: 'DELETE' });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      console.log('Movie deleted successfully, ID:', id);
      return true;
    } catch (error) {
      console.error('Error in deleteMovie:', error);
      throw error;
    }
  }
};
