import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Favorites.css';
import Navbar from './navBar';

const FavoritesPage = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/Favorites')
      .then(response => {
        setFavorites(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the favorites!', error);
      });
  }, []);

  const handleRemoveFromFavorites = (bookId) => {
    axios.delete(`http://localhost:5000/Favorites/${bookId}`)
      .then(() => {
        setFavorites(prevFavorites => prevFavorites.filter(book => book.id !== bookId));
      })
      .catch(error => {
        console.error('There was an error removing the item from favorites!', error);
      });
  };

  return (
    <div>
        <Navbar/>
    <div className="favorites-page">
      <h1>Your Favorites</h1>
      {favorites.length > 0 ? (
        favorites.map(book => (
          <div key={book.id} className="favorite-item">
            <img src={book.picture} alt={book.title} />
            <div>
              <h3>{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>Price: ₹{book.price}</p>
              <button onClick={() => handleRemoveFromFavorites(book.id)}>
                Remove from Favorites
              </button>
            </div>
          </div>
        ))
      ) : (
        <p>No favorite items found.</p>
      )}
    </div>
    </div>
  );
};

export default FavoritesPage;
