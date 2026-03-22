const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Check if Server is running
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'NexTurnos API is running' });
});

// Analysts Routes placeholder
app.get('/api/analysts', async (req, res) => {
  try {
    const analysts = await prisma.analyst.findMany();
    res.json(analysts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analysts' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
