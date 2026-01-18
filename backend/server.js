const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const repository = require('./db/repository');

const app = express();
const PORT = 3001;
const SECRET_KEY = 'your_super_secret_key_change_this_in_prod'; // In a real app, use env vars

app.use(cors());
app.use(express.json());

// Auth Middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.sendStatus(401);

    jwt.verify(token, SECRET_KEY, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Auth Routes
app.post('/api/auth/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).send('Username and password required');

        const existingUser = repository.findUser(username);
        if (existingUser) return res.status(400).send('User already exists');

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = { username, password: hashedPassword };
        repository.addUser(user);

        res.status(201).send('User registered');
    } catch (err) {
        res.status(500).send('Error registering user');
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    const user = repository.findUser(username);
    if (!user) return res.status(400).send('User not found');

    try {
        if (await bcrypt.compare(password, user.password)) {
            const token = jwt.sign({ username: user.username }, SECRET_KEY, { expiresIn: '1h' });
            res.json({ token, username: user.username });
        } else {
            res.status(401).send('Not Allowed');
        }
    } catch (err) {
        res.status(500).send('Error logging in');
    }
});

// Profile Routes (Protected)
app.get('/api/profile', authenticateToken, (req, res) => {
    const profile = repository.getProfile();
    if (profile) {
        res.json(profile);
    } else {
        res.status(500).json({ error: 'Failed to retrieve profile' });
    }
});

app.post('/api/profile', authenticateToken, (req, res) => {
    const updatedProfile = repository.updateProfile(req.body);
    if (updatedProfile) {
        res.json(updatedProfile);
    } else {
        res.status(500).json({ error: 'Failed to update profile' });
    }
});

// Metrics Routes (Protected)
app.get('/api/metrics', authenticateToken, (req, res) => {
    const metrics = repository.getMetrics();
    if (metrics) {
        res.json(metrics);
    } else {
        res.status(500).json({ error: 'Failed to retrieve metrics' });
    }
});

app.post('/api/metrics', authenticateToken, (req, res) => {
    const updatedMetrics = repository.updateMetrics(req.body);
    if (updatedMetrics) {
        res.json(updatedMetrics);
    } else {
        res.status(500).json({ error: 'Failed to update metrics' });
    }
});

// Weekly Data Routes (Protected)
app.get('/api/weekly', authenticateToken, (req, res) => {
    const weeklyData = repository.getWeeklyData();
    if (weeklyData) {
        res.json(weeklyData);
    } else {
        res.status(500).json({ error: 'Failed to retrieve weekly data' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
