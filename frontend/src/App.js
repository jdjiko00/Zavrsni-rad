import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [movies, setMovies] = useState([]);
  const [newMovieName, setNewMovieName] = useState('');
  const [newMovieRating, setNewMovieRating] = useState(0);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = () => {
    fetch('http://localhost:5000/movies')
      .then(response => response.json())
      .then(data => setMovies(data));
  };

  const sortByRatingAsc = (a, b) => a.rating - b.rating;
  const sortByRatingDesc = (a, b) => b.rating - a.rating;
  const sortByNameAsc = (a, b) => a.name.localeCompare(b.name);
  const sortByNameDesc = (a, b) => b.name.localeCompare(a.name);

  const handleSort = (type) => {
    let sortedMovies = [];
    switch (type) {
      case 'name-asc':
        sortedMovies = [...movies].sort(sortByNameAsc);
        break;
      case 'name-desc':
        sortedMovies = [...movies].sort(sortByNameDesc);
        break;
      case 'rating-asc':
        sortedMovies = [...movies].sort(sortByRatingAsc);
        break;
      case 'rating-desc':
        sortedMovies = [...movies].sort(sortByRatingDesc);
        break;
      default:
        break;
    }
    setMovies(sortedMovies);
  };

  const handleSubmit = () => {
    const movieData = {
      name: newMovieName,
      rating: Number(newMovieRating),
    };

    fetch('http://127.0.0.1:5000/movies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(movieData),
    })
    .then(fetchMovies);  // Refetch the movies after adding
  };

  const styles = {
    container: {
        fontFamily: 'Arial, sans-serif',
        padding: '40px',
        backgroundColor: '#f4f4f4',
        border: '1px solid #e1e1e1',
        borderRadius: '8px',
        boxShadow: '0px 0px 12px rgba(0, 0, 0, 0.1)',
        maxWidth: '800px',
        margin: '40px auto'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse'
    },
    th: {
        border: '1px solid #e1e1e1',
        padding: '10px',
        backgroundColor: '#333',
        color: '#fff'
    },
    td: {
        border: '1px solid #e1e1e1',
        padding: '10px',
        textAlign: 'left'
    },
    addButton: {
        backgroundColor: '#007BFF',
        color: '#fff',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        marginBottom: '20px'
    },
    input: {
        padding: '10px',
        margin: '10px 0',
        width: '100%',
        boxSizing: 'border-box'
    },
    select: {
        margin: '20px 0'
    }
};

return (
    <div className="App" style={styles.container}>
        <button style={styles.addButton} onClick={() => setShowForm(!showForm)}>+</button>
        
        {showForm && (
            <div>
                <input 
                    placeholder="Movie Name"
                    style={styles.input}
                    value={newMovieName} 
                    onChange={(e) => setNewMovieName(e.target.value)} 
                />
                <input 
                    type="number" 
                    placeholder="Rating"
                    style={styles.input}
                    value={newMovieRating} 
                    onChange={(e) => setNewMovieRating(e.target.value)} 
                />
                <button style={styles.addButton} onClick={handleSubmit}>Send</button>
            </div>
        )}

        <select style={styles.select} onChange={(e) => handleSort(e.target.value)}>
            <option value="name-asc">Sort by Name Asc</option>
            <option value="name-desc">Sort by Name Desc</option>
            <option value="rating-asc">Sort by Rating Asc</option>
            <option value="rating-desc">Sort by Rating Desc</option>
        </select>

        <table style={styles.table}>
            <thead>
                <tr>
                    <th style={styles.th}>Name</th>
                    <th style={styles.th}>Rating</th>
                </tr>
            </thead>
            <tbody>
                {movies.map(movie => (
                    <tr key={movie.id}>
                        <td style={styles.td}>{movie.name}</td>
                        <td style={styles.td}>{movie.rating}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);
}

export default App;
