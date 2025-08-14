import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './EditProfile.css'
import Navbar from './navBar';

const EditProfile = () => {
  const [userData, setUserData] = useState(null);
  const [editedData, setEditedData] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch the current user's ID from the user database
    axios.get('http://localhost:5000/user') // Assuming this returns the logged-in user's details
      .then(response => {
        const userId = response.data[0].id; // Assuming the logged-in user is the first item, or adjust logic accordingly
        fetchUserData(userId);
      })
      .catch(error => console.error('Error fetching user ID:', error));
  }, []);

  const fetchUserData = (userId) => {
    axios.get(`http://localhost:5000/user/${userId}`)
      .then(response => {
        setUserData(response.data);
        setEditedData({
          email: response.data.email,
          phone: response.data.phone || '',
          address: response.data.address || ''
        });
      })
      .catch(error => console.error('Error fetching user data:', error));
  };

  const handleSaveClick = () => {
    axios.put(`http://localhost:5000/Account/${userData.id}`, {
      ...userData,
      ...editedData
    })
      .then(() => {
        navigate('/myAccount');
      })
      .catch(error => console.error('Error updating account data:', error));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  if (!userData) {
    return <p>Loading...</p>;
  }

  return (
    <div>
    <Navbar/>
    <div className="edit-profile">
    
      <h2>Edit Profile</h2>
      <p><strong>Name:</strong> {userData.name}</p>

      <label>Email:</label>
      <input type="email" name="email" value={editedData.email} onChange={handleChange} />

      <label>Phone:</label>
      <input type="text" name="phone" value={editedData.phone} onChange={handleChange} />

      <label>Address:</label>
      <input type="text" name="address" value={editedData.address} onChange={handleChange} />

     

      <button onClick={handleSaveClick}>Save Changes</button>

    </div>
    </div>
  );
};

export default EditProfile;
