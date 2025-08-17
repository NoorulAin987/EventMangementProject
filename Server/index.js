const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static('public'));

// MySQL connection
let db;
(async () => {
  try {
    db = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: 'changeme',
      database: 'event_management'
    });
    console.log('MySQL connected');
  } catch (err) {
    console.error('Error connecting to MySQL:', err);
    process.exit(1);
  }
})();

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public/index.html'));
});

// Get all events
app.get('/events', async (req, res) => {
  try {
    const [events] = await db.execute('SELECT * FROM events');
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create new event
app.post('/events', async (req, res) => {
  const { title, date, location } = req.body;
  try {
    await db.execute(
      'INSERT INTO events (title, date, location) VALUES (?, ?, ?)',
      [title, date, location]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update event
app.put('/events/:id', async (req, res) => {
  const { title, date, location } = req.body;
  const { id } = req.params;
  try {
    await db.execute(
      'UPDATE events SET title = ?, date = ?, location = ? WHERE id = ?',
      [title, date, location, id]
    );
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete event
app.delete('/events/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.execute('DELETE FROM events WHERE id = ?', [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Register participant
app.post('/register', async (req, res) => {
  const { name, email, event_id } = req.body;
  try {
    const [participantResult] = await db.execute(
      'INSERT INTO participants (name, email) VALUES (?, ?)',
      [name, email]
    );
    const participant_id = participantResult.insertId;

    await db.execute(
      'INSERT INTO registrations (event_id, participant_id) VALUES (?, ?)',
      [event_id, participant_id]
    );

    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Fetch participants for a specific event
app.get('/participants/:event_id', async (req, res) => {
    const { event_id } = req.params;
    try {
      const [participants] = await db.execute(
        `SELECT p.id, p.name, p.email 
         FROM participants p
         JOIN registrations r ON p.id = r.participant_id
         WHERE r.event_id = ?`, 
        [event_id]
      );
      res.json(participants);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
