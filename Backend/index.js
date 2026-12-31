const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth.js');
const eventRoutes = require('./routes/events.js');
const bookingRoutes = require('./routes/booking.js');
dotenv.config();
const app = express();
app.use(cors({
    origin: [
        'http://localhost:5173',
        process.env.CLIENT_URL
    ].filter(Boolean),
    credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Eventora API is running successfully!'
    });
});

app.use('/api/auth',authRoutes);
app.use('/api/events',eventRoutes);
app.use('/api/bookings',bookingRoutes);
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log("Connected to MondoDB");
})
.catch((error) => {
     console.log('error connectiong to MongoDb :' , error);
})
const PORT = process.env.PORT || 5000;
app.listen(PORT,() =>{
   console.log(`server is running on ${PORT}`);
});