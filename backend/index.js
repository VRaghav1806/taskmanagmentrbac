const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const orgRoutes = require('./routes/orgs');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/orgs', orgRoutes);

// Database Connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/taskmanager';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.get('/health', (req, res) => res.send('API is running'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
