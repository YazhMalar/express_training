require('dotenv').config(); // Load environment variables
const express = require('express');
const app = express();
const sequelize = require('./database'); // Import Sequelize connection

// Middleware
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send('Server is running successfully!');
});

// Example: Get all companies (you’ll later replace this with controllers)
app.get('/companies', async (req, res) => {
  try {
    const [results] = await sequelize.query('SELECT * FROM companies');
    res.status(200).json(results);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch companies' });
  }
});

// Connect to database and start server
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully');

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Unable to connect to the database:', error);
  }
};

startServer();
