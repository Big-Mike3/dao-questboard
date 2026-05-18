const express = require('express');
const router = express.Router();
const Quest = require('../models/Quest');
const axios = require('axios');

// @route   GET /
// @desc    Fetch local DB quests and sync with Zero Authority API
router.get('/', async (req, res) => {
  try {
    // 1. Fetch quests saved in your local MongoDB
    const localQuests = await Quest.find().sort({ createdAt: -1 });
    
    // 2. Attempt to fetch global data from Zero Authority API safely
    let externalQuests = [];
    try {
      const response = await axios.get(process.env.ZA_API_BASE_URL || 'https://zeroauthoritydao.com/api/docs');
      externalQuests = response.data || [];
    } catch (apiErr) {
      console.log("Zero Authority API offline, running on local DB only.");
    }

    // 3. Render the dashboard with both datasets
    res.render('index', { 
      localQuests, 
      externalQuests,
      title: "Zero Authority Quest Room" 
    });
  } catch (err) {
    res.status(500).send("Backend Error: " + err.message);
  }
});

// @route   POST /quests/add
// @desc    Create a new DAO quest inside the database
router.post('/quests/add', async (req, res) => {
  try {
    const { title, description, points, category } = req.body;
    await Quest.create({ title, description, points: Number(points), category });
    res.redirect('/');
  } catch (err) {
    res.status(500).send("Failed to save quest: " + err.message);
  }
});

module.exports = router;
