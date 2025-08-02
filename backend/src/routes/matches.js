const express = require('express');
const router = express.Router();
const db = require('../database/database');

// Mock data
const matches = [
  {
    id: '1',
    title: 'World Championship Final',
    player1: { name: 'Ronnie O\'Sullivan', country: 'England' },
    player2: { name: 'Judd Trump', country: 'England' },
    date: new Date(),
    status: 'completed'
  }
];

// Get all matches
router.get('/', (req, res) => {
  res.json({ matches });
});

// Get match by ID
router.get('/:id', (req, res) => {
  const match = matches.find(m => m.id === req.params.id);
  if (!match) {
    return res.status(404).json({ error: 'Match not found' });
  }
  res.json({ match });
});

// Create match
router.post('/', (req, res) => {
  const { title, player1, player2 } = req.body;
  const newMatch = {
    id: Date.now().toString(),
    title,
    player1,
    player2,
    date: new Date(),
    status: 'scheduled'
  };
  matches.push(newMatch);
  res.status(201).json({ match: newMatch });
});

// GET /matches - Get all matches
router.get('/matches', (req, res) => {
  try {
    // In a real app, you would fetch from database with pagination
    // For now, return all matches
    res.json({
      success: true,
      matches: matches,
      total: matches.length
    });
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /match - Create a new match
router.post('/match', async (req, res) => {
  try {
    const { opponent, rules, playerName } = req.body;
    
    if (!opponent || !rules || !playerName) {
      return res.status(400).json({ 
        error: 'Missing required fields: opponent, rules, and playerName are required' 
      });
    }

    const matchData = {
      id: Date.now().toString(), // Simple ID generation
      playerName,
      opponent,
      rules,
      status: 'pending',
      createdAt: new Date().toISOString(),
      result: null
    };

    // In a real app, you would save to database
    // For now, we'll use mock data approach
    matches.push(matchData);

    res.status(201).json({
      success: true,
      match: matchData
    });

  } catch (error) {
    console.error('Error creating match:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router; 