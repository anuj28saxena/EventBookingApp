
const express =  require('express');
const dotenv =  require('dotenv');  
const cors =  require('cors');   
const mongoose =  require('mongoose');
const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings');
const eventsRoutes = require('./routes/events');

// Load environment variables from .env file
dotenv.config();

const app = express();
// Enable CORS for all routes
app.use(cors());   
app.use(express.json());

// Routes 
app.use('/api/auth', authRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/bookings', bookingRoutes);



app.get('/', (req, res) => {
    res.send('Server is running 🚀');
});


// connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => { 
    console.log('Connected to MongoDB');
}).catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});
 

// const PORT = process.env.PORT || 5000;
const PORT = 5000;

app.listen(PORT, () => {    
    console.log(`Server is running on port ${PORT}`);
});
