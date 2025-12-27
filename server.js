const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  user: 'postgres',       // your postgres username
  host: 'localhost',
  database: 'expense_tracker',
  password: 'your_password',
  port: 5432,
});

// Add expense
app.post('/expenses', async (req, res) => {
  const { description, amount, date } = req.body;
  const result = await pool.query(
    'INSERT INTO expenses (description, amount, date) VALUES ($1, $2, $3) RETURNING *',
    [description, amount, date]
  );
  res.json(result.rows[0]);
});

// Get all expenses
app.get('/expenses', async (req, res) => {
  const result = await pool.query('SELECT * FROM expenses ORDER BY date DESC');
  res.json(result.rows);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
