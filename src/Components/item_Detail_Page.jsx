import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './item_Detail_Page.css'; 
import Navbar from './navBar';

function ItemDetailPage() {
  const { id } = useParams();  // Get the book ID from the URL
  const [book, setBook] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:5000/Book/${id}`)
      .then(response => {
        setBook(response.data);
        // Check if the book is already marked as favorite
        axios.get(`http://localhost:5000/Favorites`)
          .then(favResponse => {
            const favoriteBooks = favResponse.data;
            setIsFavorite(favoriteBooks.some(favBook => favBook.id === response.data.id));
          });
      })
      .catch(error => {
        console.error('There was an error fetching the book details!', error);
      });
  }, [id]);

  const handleAddToCart = () => {
    axios.get(`http://localhost:5000/cartItems`)
      .then(response => {
        const cartItems = response.data;
        const itemInCart = cartItems.find(item => item.id === book.id);

        if (itemInCart) {
          alert('Already in your cart');
        } else {
          if (book.quantity > 0) {
            axios.patch(`http://localhost:5000/Book/${book.id}`, { quantity: book.quantity - 1 })
              .then(() => {
                const bookToAdd = { ...book, quantity: 1 };
                axios.post(`http://localhost:5000/cartItems`, bookToAdd)
                  .then(() => {
                    alert('Added to cart');
                  })
                  .catch(error => {
                    console.error('There was an error adding the book to the cart!', error);
                  });
              });
          } else {
            alert('Not enough stock available');
          }
        }
      })
      .catch(error => {
        console.error('There was an error checking the cart items!', error);
      });
  };

  const handleAddToFavorites = () => {
    if (isFavorite) {
      axios.delete(`http://localhost:5000/Favorites/${book.id}`)
        .then(() => {
          setIsFavorite(false);
          alert('Removed from favorites');
        })
        .catch(error => {
          console.error('There was an error removing the book from favorites!', error);
        });
    } else {
      axios.post(`http://localhost:5000/Favorites`, book)
        .then(() => {
          setIsFavorite(true);
          alert('Added to favorites');
        })
        .catch(error => {
          console.error('There was an error adding the book to favorites!', error);
        });
    }
  };

  if (!book) {
    return <div>Loading...</div>;
  }

  return (
    <div>
              <Navbar />
    <div className="item-detail-page">
      <div className="item-detail-container">
        <div className="item-image">
          <img src={book.picture} alt={book.title} style={{ width: 300, height: 400 }} />
        </div>
        <div className="item-details">
          <h2>{book.title}</h2>
          <p><strong>Author:</strong> {book.author}</p>
          <p><strong>Rating:</strong> {book.rating}</p>
          <p><strong>Price:</strong> ₹{book.price}</p>
          <p><strong>Category:</strong> {book.category}</p>
          <p><strong>Summary:</strong> {book.Summary}</p>

          <div className="item-buttons">
            <button onClick={handleAddToCart}>Add to Cart</button>
            <button onClick={handleAddToFavorites}>
              {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default ItemDetailPage;
