const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const app = express();

app.use(express.json());

// Routes
app.use('/students', require('./routes/studentRoutes'));
app.use('/courses', require('./routes/courseRoutes'));

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Student Management System API is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
