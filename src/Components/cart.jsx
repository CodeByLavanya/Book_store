import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './navBar';
import './cart.css'

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [razorpayLoaded, setRazorpayLoaded] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/cartItems')
      .then(response => setCartItems(response.data))
      .catch(error => console.error('Error fetching cart items:', error));

    if(!window.Razorpay){
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => setRazorpayLoaded(true);
    script.onerror = () => console.error("Failed to load Razorpay SDK");
    document.body.appendChild(script);
  }else{
    setRazorpayLoaded(true);
  }},[]);

  const handleQuantityChange = (id, delta) => {
    const itemToUpdate = cartItems.find(item => item.id === id);

    if (itemToUpdate) {
      const newQuantity = itemToUpdate.quantity + delta;

      if (newQuantity > 0) {
        axios.patch(`http://localhost:5000/cartItems/${id}`, { quantity: newQuantity })
          .then(() => {
            // Adjust book stock quantity in the Book db as well
            axios.get(`http://localhost:5000/Book/${id}`)
              .then(bookResponse => {
                const book = bookResponse.data;
                const updatedBookQuantity = book.quantity - delta;

                if (updatedBookQuantity >= 0) {
                  axios.patch(`http://localhost:5000/Book/${id}`, { quantity: updatedBookQuantity })
                    .then(() => {
                      setCartItems(prevItems =>
                        prevItems.map(item =>
                          item.id === id ? { ...item, quantity: newQuantity } : item
                        )
                      );
                    })
                    .catch(error => {
                      console.error('There was an error updating the book quantity!', error);
                    });
                } else {
                  alert("Not enough stock available");
                }
              })
              .catch(error => {
                console.error('There was an error fetching the book details!', error);
              });
          })
          .catch(error => {
            console.error('There was an error updating the cart item!', error);
          });
      }
    }
  };


  const handleRemove = (id) => {
    const itemToRemove = cartItems.find(item => item.id === id);

    if (itemToRemove) {
      axios.delete(`http://localhost:5000/cartItems/${id}`)
        .then(() => {
          axios.get(`http://localhost:5000/Book/${id}`)
            .then(bookResponse => {
              const book = bookResponse.data;
              const updatedBookQuantity = book.quantity + itemToRemove.quantity;

              axios.patch(`http://localhost:5000/Book/${id}`, { quantity: updatedBookQuantity })
                .then(() => {
                  setCartItems(prevItems => prevItems.filter(item => item.id !== id));
                })
                .catch(error => {
                  console.error('There was an error updating the book quantity!', error);
                });
            })
            .catch(error => {
              console.error('There was an error fetching the book details!', error);
            });
        })
        .catch(error => {
          console.error('There was an error removing the item from the cart!', error);
        });
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    if (!razorpayLoaded) {
      alert("Razorpay SDK is still loading. Please wait and try again.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/create-order", {
        amount: subtotal * 100, // Convert to paise
      });

      const order = response.data;

      let options = {
        "key": "rzp_test_XXXXXXXXXXXXXX", // Replace with your Razorpay Key ID
        "amount": order.amount,
        "currency": "INR",
        "name": "Kani Shopee",
        "description": "Kids Accessories Purchase",
        "order_id": order.id,
        "handler": function (response) {
          alert("Payment successful! Payment ID: " + response.razorpay_payment_id);
          window.location.href = "/order-success";
        },
        "prefill": {
          "name": "Customer Name",
          "email": "customer@example.com",
          "contact": "9876543210"
        },
        "theme": {
          "color": "#3399cc"
        }
      };

      var rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error("Error during checkout:", error);
      alert("Payment failed!");
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0).toFixed(2);

  return (
    <div>
      <Navbar />
      <div className='cart'>
        <h2>Shopping Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div>
            {cartItems.map(item => (
              <div key={item.id} className='cart-item'>
                <div><img src={item.picture} alt='' style={{ width: 150, height: 180 }} /></div>
                <span>Title: {item.title}<br />Price: ₹{parseFloat(item.price).toFixed(2)}</span>
                <div className='quantity-controls'>
                  <button onClick={() => handleQuantityChange(item.id, -1)} disabled={item.quantity === 1}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                </div>
                <button onClick={() => handleRemove(item.id)}>Remove</button>
              </div>
            ))}
            <div className='subtotal'>
              <strong>Sub-Total:</strong> ₹{subtotal}
            </div>
            <button className='checkout' onClick={handleCheckout}>Checkout</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;