const express = require('express');
const cors = require('cors');
const path = require('path');
const { pool, initDb } = require('./db');
const { sendNotification } = require('./bot');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../')));

// Initialize DB structure
initDb();

// Routes
app.post('/api/contact', async (req, res) => {
    const { name, contact, message } = req.body;

    if (!name || !contact) {
        return res.status(400).json({ error: 'Name and contact are required' });
    }

    try {
        // Save to Database
        const result = await pool.query(
            'INSERT INTO contact_requests (name, contact, message) VALUES ($1, $2, $3) RETURNING *',
            [name, contact, message]
        );

        // Send Notification
        await sendNotification({ name, contact, message });

        res.status(201).json({ message: 'Request received successfully', data: result.rows[0] });
    } catch (err) {
        console.error('Error processing request:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
