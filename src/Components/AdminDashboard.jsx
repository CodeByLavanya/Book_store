import React, { useState } from 'react';
import './AdminDashboard.css';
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

  const handleAddItem = (book) => {
    // Code to handle adding the item, e.g., showing a form to enter details
    // Or you can navigate to an "Add Item" page if needed
    navigate(`/admin/addbook`);
  };

  const handleRemoveItem = (book) => {
    // Code to handle removing the item from the database
    axios.delete(`http://localhost:5000/Book/${book.id}`)
      .then(() => {
        alert("Book removed successfully");
        // Optionally, you may want to refresh the book list or update state
        window.location.reload();
      })
      .catch(error => {
        console.error('There was an error removing the book!', error);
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
                <div className='btn_actions'>
                  <button onClick={(e) => { e.stopPropagation(); handleAddItem(book); }}>Add Item</button> &nbsp; &nbsp; &nbsp;
                  <button onClick={(e) => { e.stopPropagation(); handleRemoveItem(book); }}>Remove Item</button>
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
