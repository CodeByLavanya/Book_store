const express = require('express');
const path = require('path');
const app = express();

// Serve static files from the 'src' directory
app.use('/data', express.static(path.join(__dirname, 'src')));

// Start the server
app.listen(5000, () => {
  console.log('Server is running on port 5000');
});


const Razorpay = require("razorpay");
const cors = require("cors");
require("dotenv").config();

app.use(express.json());
app.use(cors());

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET,
});

app.post("/create-order", async (req, res) => {
    const { amount } = req.body;

    try {
        const order = await razorpay.orders.create({
            amount: amount * 100, // Convert to paise
            currency: "INR",
            receipt: `order_${Date.now()}`,
        });

        res.json(order);
    } catch (error) {
        res.status(500).json({ error: "Error creating order" });
    }
});

app.post("/payments", async (req, res) => {
    const { orderId, paymentId, amount, user } = req.body;

    // Store payment details in the database (Example: JSON Server or MongoDB)
    console.log(`Payment received: ${paymentId} for Order ${orderId} - ₹${amount}`);

    res.json({ success: true, message: "Payment stored successfully" });
});

app.listen(5000, () => console.log("Server running on port 5000"));