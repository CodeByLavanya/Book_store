import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './myAccount.css';
import Navbar from './navBar';
const Account = () => {
  const navigate = useNavigate();

  const handleDeleteAccount = async () => {
    const loggedInUser = JSON.parse(sessionStorage.getItem('loggedInUser'));

    if (loggedInUser && loggedInUser.username) {
      try {
        // Fetch the user data to get the user ID
        const response = await axios.get(`http://localhost:5000/user?username=${loggedInUser.username}`);
        const user = response.data[0]; // Assuming the first result is the correct user

        if (user && user.id) {
          // Send a DELETE request to remove the user
          await axios.delete(`http://localhost:5000/user/${user.id}`);

          // Clear session storage and navigate to home or login page
          sessionStorage.removeItem('loggedInUser');
          alert('Account deleted successfully.');
          navigate('/');
        } else {
          alert('User not found.');
        }
      } catch (error) {
        console.error('Error deleting account:', error);
        alert('Failed to delete account. Please try again.');
      }
    } else {
      // alert('No logged-in user found.');
    }
  };

  return (
    <div>
    <Navbar/>
    <div className="account">
      <h2>My Account</h2>
      <Link to="/edit-profile">Edit Profile</Link>
      {/* <Link to="/login" onClick={() => sessionStorage.removeItem('loggedInUser')}>Logout</Link> */}
      <Link to="/" onClick={handleDeleteAccount}>Delete Account</Link>
    </div>
    </div>
  );
};

export default Account;