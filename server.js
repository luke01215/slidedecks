const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'data', 'scores.json');
const PLAYERS_FILE = path.join(__dirname, 'data', 'players.json');

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.static('.')); // Serve static files from current directory

// Ensure data directory exists
const ensureDataDir = async () => {
    try {
        await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    } catch (error) {
        console.error('Error creating data directory:', error);
    }
};

// Load data from JSON files
const loadData = async (filename, defaultData = {}) => {
    try {
        const data = await fs.readFile(filename, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        if (error.code === 'ENOENT') {
            // File doesn't exist, return default data
            await saveData(filename, defaultData);
            return defaultData;
        }
        throw error;
    }
};

// Save data to JSON files
const saveData = async (filename, data) => {
    try {
        await fs.writeFile(filename, JSON.stringify(data, null, 2));
    } catch (error) {
        console.error('Error saving data:', error);
        throw error;
    }
};

// API Routes

// Get all players
app.get('/api/players', async (req, res) => {
    try {
        const players = await loadData(PLAYERS_FILE, []);
        res.json(players);
    } catch (error) {
        console.error('Error getting players:', error);
        res.status(500).json({ error: 'Failed to get players' });
    }
});

// Add or update a player
app.post('/api/players', async (req, res) => {
    try {
        const { name } = req.body;
        
        if (!name || name.trim().length === 0) {
            return res.status(400).json({ error: 'Player name is required' });
        }
        
        const players = await loadData(PLAYERS_FILE, []);
        const playerName = name.trim();
        
        // Check if player already exists
        const existingPlayer = players.find(p => p.name.toLowerCase() === playerName.toLowerCase());
        
        if (existingPlayer) {
            existingPlayer.lastSeen = new Date().toISOString();
        } else {
            players.push({
                id: Date.now().toString(),
                name: playerName,
                createdAt: new Date().toISOString(),
                lastSeen: new Date().toISOString()
            });
        }
        
        await saveData(PLAYERS_FILE, players);
        res.json({ success: true, player: existingPlayer || players[players.length - 1] });
    } catch (error) {
        console.error('Error adding player:', error);
        res.status(500).json({ error: 'Failed to add player' });
    }
});

// Get scores (with optional filtering)
app.get('/api/scores', async (req, res) => {
    try {
        const { player, deck, limit = 50 } = req.query;
        let scores = await loadData(DATA_FILE, []);
        
        // Filter by player if specified
        if (player) {
            scores = scores.filter(score => 
                score.playerName.toLowerCase() === player.toLowerCase()
            );
        }
        
        // Filter by deck if specified
        if (deck && deck !== 'all') {
            scores = scores.filter(score => score.deckId === deck);
        }
        
        // Sort by accuracy (desc), then by best streak (desc), then by timestamp (desc)
        scores.sort((a, b) => {
            if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
            if (b.bestStreak !== a.bestStreak) return b.bestStreak - a.bestStreak;
            return new Date(b.timestamp) - new Date(a.timestamp);
        });
        
        // Limit results
        scores = scores.slice(0, parseInt(limit));
        
        res.json(scores);
    } catch (error) {
        console.error('Error getting scores:', error);
        res.status(500).json({ error: 'Failed to get scores' });
    }
});

// Save a score
app.post('/api/scores', async (req, res) => {
    try {
        const scoreData = req.body;
        
        // Validate required fields
        const required = ['playerName', 'deckId', 'deckName', 'accuracy', 'correct', 'incorrect', 'total', 'bestStreak'];
        for (const field of required) {
            if (scoreData[field] === undefined || scoreData[field] === null) {
                return res.status(400).json({ error: `Missing required field: ${field}` });
            }
        }
        
        const scores = await loadData(DATA_FILE, []);
        
        // Find existing score for this player/deck combination
        const existingIndex = scores.findIndex(score => 
            score.playerName.toLowerCase() === scoreData.playerName.toLowerCase() &&
            score.deckId === scoreData.deckId
        );
        
        // Add timestamp
        scoreData.timestamp = new Date().toISOString();
        
        // Only save if it's a new personal best
        let shouldSave = false;
        if (existingIndex === -1) {
            // No existing score, always save
            shouldSave = true;
        } else {
            const existing = scores[existingIndex];
            // Save if better accuracy, or same accuracy but better streak
            if (scoreData.accuracy > existing.accuracy || 
                (scoreData.accuracy === existing.accuracy && scoreData.bestStreak > existing.bestStreak)) {
                shouldSave = true;
            }
        }
        
        if (shouldSave) {
            if (existingIndex === -1) {
                scores.push(scoreData);
            } else {
                scores[existingIndex] = scoreData;
            }
            
            await saveData(DATA_FILE, scores);
            res.json({ success: true, isNewBest: true, score: scoreData });
        } else {
            res.json({ success: true, isNewBest: false, score: scores[existingIndex] });
        }
        
    } catch (error) {
        console.error('Error saving score:', error);
        res.status(500).json({ error: 'Failed to save score' });
    }
});

// Get leaderboard for a specific deck
app.get('/api/leaderboard/:deckId', async (req, res) => {
    try {
        const { deckId } = req.params;
        const { limit = 10 } = req.query;
        
        let scores = await loadData(DATA_FILE, []);
        
        // Filter by deck (unless it's 'all')
        if (deckId !== 'all') {
            scores = scores.filter(score => score.deckId === deckId);
        }
        
        // Sort and limit
        scores.sort((a, b) => {
            if (b.accuracy !== a.accuracy) return b.accuracy - a.accuracy;
            if (b.bestStreak !== a.bestStreak) return b.bestStreak - a.bestStreak;
            return new Date(b.timestamp) - new Date(a.timestamp);
        });
        
        scores = scores.slice(0, parseInt(limit));
        
        res.json(scores);
    } catch (error) {
        console.error('Error getting leaderboard:', error);
        res.status(500).json({ error: 'Failed to get leaderboard' });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'ok', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({ error: 'Internal server error' });
});

// Initialize and start server
const startServer = async () => {
    try {
        await ensureDataDir();
        
        app.listen(PORT, () => {
            console.log(`🚀 FlashGenius API server running on port ${PORT}`);
            console.log(`📊 Data stored in: ${path.dirname(DATA_FILE)}`);
            console.log(`🌐 Frontend available at: http://localhost:${PORT}`);
            console.log(`📡 API endpoints at: http://localhost:${PORT}/api/`);
        });
    } catch (error) {
        console.error('Failed to start server:', error);
        process.exit(1);
    }
};

startServer();

module.exports = app;