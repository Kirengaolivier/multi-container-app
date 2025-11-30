const express = require('express');
const mysql = require('mysql2');  // Changed from 'mysql' to 'mysql2'
const app = express();

let db;

// Function to create connection and attempt with retry
function connectWithRetry() {
  // Create a new connection object on each attempt
  db = mysql.createConnection({
    host: 'mysql',
    user: 'root',
    password: 'rootpass',
    database: 'testdb'
  });

  db.connect(err => {
    if (err) {
      console.log('MySQL not ready, retrying in 3 seconds...', err.code);
      db.destroy(); // Clean up the failed connection
      setTimeout(connectWithRetry, 3000);
    } else {
      console.log('Connected to MySQL successfully!');
    }
  });

  // Handle connection errors after initial connection
  db.on('error', (err) => {
    console.log('Database error:', err);
    if (err.code === 'PROTOCOL_CONNECTION_LOST') {
      connectWithRetry();
    }
  });
}

// Start the connection process
connectWithRetry();

app.get('/', (req, res) => {
  res.send('Node.js app running via Nginx reverse proxy!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
