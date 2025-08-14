import React, { useState, useEffect } from 'react';
import Navbar from './navBar';
import './Home.css';
import Dashboard from './Dashboard';
import axios from 'axios';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    fetch("http://localhost:5000/Book")
      .then(response => response.json())
      .then(data => {
        if (data && Array.isArray(data)) {
          setBooks(data);
          setFilteredBooks(data);
        } else if (data && data.Book && Array.isArray(data.Book)) {
          setBooks(data.Book);
          setFilteredBooks(data.Book);
        } else {
          console.error('Fetched data is not in expected format:', data);
        }
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  useEffect(() => {
    if (Array.isArray(books)) {
      const filtered = books.filter(book =>
        selectedCategory === 'All' || book.category === selectedCategory
      );
      setFilteredBooks(filtered);
    }
  }, [selectedCategory, books]);

  const handleCategoryChange = (event) => {
    setSelectedCategory(event.target.value);
  };

  const handleSearch = (query) => {
    if (query) {
      const results = books.filter(book =>
        book.title.toLowerCase().includes(query.toLowerCase()) ||
        book.author.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredBooks(results);
    } else {
      // Reset filtered books if search query is empty
      setFilteredBooks(books);
    }
  };

  const handleAddToCart = (book) => {
    axios.post('http://localhost:5000/cartItems', { ...book, quantity: 1 })
      .then(response => {
        console.log('Book added to cart:', response.data);
      })
      .catch(error => {
        console.error('There was an error adding the book to the cart!', error);
      });
  };

  return (
    <div className='home'>
      <Navbar onSearch={handleSearch} />
      <div id="HeaderRow" className="cus_borderbottom" />
      <div className='Product_template'>
        <div className='Facet'>
          <div className='Categories_header'> 
            Categories
          </div>
          <div className='category_list'>
            {['All', 'Fantasy', 'Non-fiction', 'Horror', 'Science Fiction', 'Historical Fiction', 'Crime Fiction', 'Psychology'].map(category => (
              <div className='category_name' key={category}>
                 <label className='category_body'>{category}</label>
                 <input 
                  type='radio' 
                  className='category' 
                  value={category} 
                  checked={selectedCategory === category} 
                  onChange={handleCategoryChange} 
                />
              </div>
            ))}
          </div>
        </div>
        <div className='Product_container'>
          <Dashboard books={filteredBooks} onAddToCart={handleAddToCart} />
        </div>
      </div>
    </div>
  );
};

export default Home;
