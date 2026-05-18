require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const mainRoutes = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// Request body parser middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static assets
app.use(express.static(path.join(__dirname, 'public')));

// Set up Templating View Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Mount Backend Routes
app.use('/', mainRoutes);

// Database Connection
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/questboard';
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Engine Operational 🚀'))
  .catch(err => console.error('Database connection failure ❌', err));

app.listen(PORT, () => {
  console.log(`Backend running hot on port ${PORT} 📲`);
});
