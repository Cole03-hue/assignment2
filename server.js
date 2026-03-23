const express = require('express');
const path = require('path');
const app = express();

// 1. Load your database file directly
const database = require('./db.json');

// 2. Tell the server to host your website files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// 3. Create the /api route to send your database data
app.get('/api', (req, res) => {
    res.json(database);
});

// 4. Export the server so Vercel can run it
module.exports = app;