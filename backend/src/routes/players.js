const express = require('express');
const router = express.Router();
const db = require('../database/database');

// Mock players data
const players = [
  {
    id: '1',
    name: 'Ronnie O\'Sullivan',
    country: 'England',
    ranking: 1,
    stats: {
      totalMatches: 1200,
      wins: 850,
      losses: 350,
      winRate: 70.8,
      averageBreak: 45.2,
      highestBreak: 147,
      pottingAccuracy: 92.5
    }
  },
  {
    id: '2',
    name: 'Judd Trump',
    country: 'England',
    ranking: 2,
    stats: {
      totalMatches: 950,
      wins: 650,
      losses: 300,
      winRate: 68.4,
      averageBreak: 42.8,
      highestBreak: 147,
      pottingAccuracy: 89.7
    }
  }
];

// Get all players
router.get('/', (req, res) => {
  res.json({ players });
});

// Get player by ID
router.get('/:id', (req, res) => {
  const player = players.find(p => p.id === req.params.id);
  if (!player) {
    return res.status(404).json({ error: 'Player not found' });
  }
  res.json({ player });
});

// Get player stats
router.get('/:id/stats', (req, res) => {
  const player = players.find(p => p.id === req.params.id);
  if (!player) {
    return res.status(404).json({ error: 'Player not found' });
  }
  res.json({ stats: player.stats });
});

// POST /player - Create a new player
router.post('/player', async (req, res) => {
  try {
    const { name, email, skills } = req.body;
    
    if (!name) {
      return res.status(400).json({ 
        error: 'Missing required field: name is required' 
      });
    }

    // Check if player already exists
    const existingPlayer = players.find(p => p.name.toLowerCase() === name.toLowerCase());
    if (existingPlayer) {
      return res.status(400).json({ 
        error: 'Player with this name already exists' 
      });
    }

    const playerData = {
      id: Date.now().toString(), // Simple ID generation
      name,
      email: email || null,
      skills: skills || [],
      rating: 1200, // Default rating
      matchesPlayed: 0,
      wins: 0,
      losses: 0,
      createdAt: new Date().toISOString()
    };

    // In a real app, you would save to database
    // For now, we'll use mock data approach
    players.push(playerData);

    res.status(201).json({
      success: true,
      player: playerData
    });

  } catch (error) {
    console.error('Error creating player:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router; 