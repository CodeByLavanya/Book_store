import React from 'react';
import { useLocation } from 'react-router-dom';
import './search.css'

const Search = () => {
  const location = useLocation();
  const { filteredBooks } = location.state || { filteredBooks: [] }; // Default to an empty array if no state is passed

  return (
    <div className="search-results">
      <h2>Search Results</h2>
      {filteredBooks.length > 0 ? (
        <ul>
          {filteredBooks.map((book) => (
            <li key={book.id} className="book-item">
              <img src={book.image} alt={book.title} className="book-image" />
              <div className="book-details">
                <h3>{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>Category: {book.category}</p>
                <p>Rating: {book.rating}</p>
                <p>Price: ₹{book.price}</p>
                <p>Summary: {book.summary}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No books found matching your search criteria.</p>
      )}
    </div>
  );
};

export default Search;
