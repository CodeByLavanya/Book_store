import React, { useState, useEffect } from 'react';
import Booklogo from '../Components/Asset/LoginSignup/booklogo.png';
import search_icon from '../Components/Asset/LoginSignup/search_icon.png';
import heart from '../Components/Asset/LoginSignup/heart_nav.png';
import cart from '../Components/Asset/LoginSignup/cart.png';
import user from '../Components/Asset/LoginSignup/user.png';
import Home from '../Components/Asset/LoginSignup/home.png';
import Home_fill from '../Components/Asset/LoginSignup/home_fill.png';
import cart_fill from '../Components/Asset/LoginSignup/cart_fill.png';
import './navBar.css';
import { useNavigate, useLocation } from 'react-router-dom';

const Navbar = ({ onSearch }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isCartFilled, setIsCartFilled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (location.pathname === '/cart') {
      setIsCartFilled(true);
    } else {
      setIsCartFilled(false);
    }
  }, [location]);

  const handleAddToCart = () => {
    setIsCartFilled(true);
    navigate('/cart');
  };

  const handleNavigateToFavorites = () => {
    navigate('/Favorites');
  };

  const handleNavigateToHome = () => {
    navigate('/home');
  };

  const handleUserMenuToggle = () => {
    setIsUserMenuOpen((prev) => !prev);
  };

  const handleNavigateToAccount = () => {
    navigate('/myAccount');
    setIsUserMenuOpen(false);
  };

  const handleLogout = () => {
    // Implement your logout logic here
    setIsUserMenuOpen(false);
    navigate('/login');
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <div className='navbar'>
      <img src={Booklogo} alt="" className='logo' />
      <div className='search_box'>
        <img src={search_icon} alt="" className='search_icon' />
        <input
          className='search_field'
          type="search"
          placeholder='Search'
          value={searchQuery}
          onChange={handleSearchChange}
        />
      </div>
      <div className='div_icon'>
        <button className='icon' onClick={handleNavigateToHome}>
          <img src={location.pathname === '/home' ? Home_fill : Home} alt="Home" />
        </button>
        <button className='icon' onClick={handleNavigateToFavorites}>
          <img src={heart} alt="Favorites" />
        </button>
        <button className='icon-cart_btn' onClick={handleAddToCart}>
          <img src={isCartFilled ? cart_fill : cart} alt="Cart" />
        </button>
        <div className='icon user-icon'>
          <button className='icon' onClick={handleUserMenuToggle}>
            <img src={user} alt="User" />
          </button>
          {isUserMenuOpen && (
            <div className='user-menu'>
              <button onClick={handleNavigateToAccount}>My Account</button>
              <button onClick={handleLogout}>Logout</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
