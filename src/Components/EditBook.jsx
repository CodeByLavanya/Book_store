import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function EditBook() {
  const { bookId } = useParams(); // Get the book ID from the URL parameters
  const [book, setBook] = useState({
    name: '',
    picture: '',
    author: '',
    quantity: 0,
    price: 0,
    category: '',
    summary: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch the book details when the component mounts
    axios.get(`http://localhost:5000/Book/${bookId}`)
      .then(response => {
        setBook(response.data);
      })
      .catch(error => {
        console.error('There was an error fetching the book details!', error);
      });
  }, [bookId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook(prevBook => ({
      ...prevBook,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:5000/Book/${bookId}`, book)
      .then(() => {
        alert('Book updated successfully');
        navigate('/admin/dashboard'); // Redirect to the dashboard or another page
      })
      .catch(error => {
        console.error('There was an error updating the book!', error);
      });
  };

  return (
    <div className='edit-book'>
      <h1>Edit Book</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={book.name}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Picture URL:</label>
          <input
            type="text"
            name="picture"
            value={book.picture}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Author:</label>
          <input
            type="text"
            name="author"
            value={book.author}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Quantity:</label>
          <input
            type="number"
            name="quantity"
            value={book.quantity}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={book.price}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Category:</label>
          <input
            type="text"
            name="category"
            value={book.category}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Summary:</label>
          <textarea
            name="summary"
            value={book.summary}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Save Changes</button>
      </form>
    </div>
  );
}

export default EditBook;
