// server/app.js
const express = require('express');
const path = require('path');

const app = express();

const sessionMiddleware = require('./config/session');
const errorHandler = require('./middleware/errorMiddleware');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const learnerRoutes = require('./routes/learnerRoutes');
const verifierRoutes = require('./routes/verifierRoutes');

// Middleware
app.use(express.json());
app.use(sessionMiddleware);
app.use('/api/admin', adminRoutes);
app.use('/api/learner', learnerRoutes);
app.use('/api/verifier', verifierRoutes);
app.use('/api/auth', authRoutes);

// Serve frontend
app.use(express.static(path.join(__dirname, '../client')));
app.use('/uploads', express.static('public/uploads'));

// Test route
app.use((req, res, next) => {
    console.log(`📡 Incoming: ${req.method} ${req.url}`);
    next();
});
app.get('/api/test', (req, res) => {
    res.json({ message: "Server working fine" });
});

app.use(errorHandler);

module.exports = app;