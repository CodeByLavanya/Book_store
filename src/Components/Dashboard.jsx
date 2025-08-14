import React, { useState } from 'react';
import './Dashboard.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard({ books, onAddToCart }) {
  const [selectedQuantities, setSelectedQuantities] = useState({});
  const navigate = useNavigate();

  const handleQuantityChange = (e, bookId) => {
    const { value } = e.target;
    setSelectedQuantities(prevQuantities => ({
      ...prevQuantities,
      [bookId]: Number(value)
    }));
  };

  const handleAddToCart = (book) => {
    const quantityToAdd = selectedQuantities[book.id] || 1;

    axios.get('http://localhost:5000/cartItems')
      .then(response => {
        const cartItems = response.data;
        const itemInCart = cartItems.find(item => item.id === book.id);
        alert("Added to  your cart");
        if (itemInCart) {
          alert("Already in your cart");
        } else {
          if (book.quantity >= quantityToAdd) {
            axios.patch(`http://localhost:5000/Book/${book.id}`, { quantity: book.quantity - quantityToAdd })
              .then(() => {
                const bookWithSelectedQuantity = { ...book, quantity: quantityToAdd };
                onAddToCart(bookWithSelectedQuantity);
              })
              .catch(error => {
                console.error('There was an error updating the book quantity!', error);
              });
          } else {
            alert("Not enough stock available");
          }
        }
      })
      .catch(error => {
        console.error('There was an error checking the cart items!', error);
      });
  };

  const handleAddToFavorites = (book) => {
    axios.get('http://localhost:5000/Favorites')
      .then(response => {
        const favorites = response.data;
        const itemInFavorites = favorites.find(item => item.id === book.id);

        if (itemInFavorites) {
          alert("Already in your favorites");
        } else {
          axios.post('http://localhost:5000/Favorites', book)
            .then(() => {
              alert("Added to favorites");
            })
            .catch(error => {
              console.error('There was an error adding the book to favorites!', error);
            });
        }
      })
      .catch(error => {
        console.error('There was an error checking the favorites!', error);
      });
  };

  const navigateToDetailPage = (bookId) => {
    navigate(`/item_Detail_Page/${bookId}`);
  };

  return (
    <div className='Dash_board'>
      <h1>Books List</h1>
      <div className='book_list'>
        {books.length === 0 ? (
          <p>No books available.</p>
        ) : (
          books.map(book => (
            <div
              className='book_item'
              key={book.id}
              onClick={() => navigateToDetailPage(book.id)}
              style={{ cursor: 'pointer' }}
            >
              <div className='book_img'>
                <img src={book.picture} alt={book.title} style={{ width: 180, height: 250 }} />
              </div>
              <div className='book_details'>
                <div>
                  <strong>{book.title}</strong> <br />Author: {book.author}
                </div>
                <div>Price: ₹{book.price}</div>
                <div>Rating: {book.rating}</div>
                <div className='btn_cart'>
                  <button onClick={(e) => { e.stopPropagation(); handleAddToCart(book);}} className='Button_Dash'>Add to cart</button> &nbsp; &nbsp; &nbsp;
                  <button onClick={(e) => { e.stopPropagation(); handleAddToFavorites(book); }} className='Button_Dash'>Add to favorites</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
