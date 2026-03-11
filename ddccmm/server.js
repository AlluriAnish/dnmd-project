const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB (replace with your own URI)
const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/datamining';
mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// load model for storing mined data
const Data = require('./models/Data');

// Basic CRUD routes
app.get('/api/data', async (req, res) => {
  const items = await Data.find().sort({ createdAt: -1 });
  res.json(items);
});

app.post('/api/data', async (req, res) => {
  const d = new Data({ value: req.body.value });
  await d.save();
  res.status(201).json(d);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
