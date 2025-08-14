const express = require('express');
const logsRouter = require('./routes/logs');
const cors = require('cors'); 


const app = express();
app.use(cors({
  origin: 'http://localhost:5173', // your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// Routes
app.use('/logs', logsRouter);

// Health check
app.get('/', (req, res) => {
  res.send({ status: 'Log Ingestion API running' });
});

// Start server
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
