require('dotenv').config(); // Loads .env variables

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { setRepository } = require('./repositories/review/reviewRepository');

const app = express();
app.use(cors());
app.use(express.json());

// Determine DB type from command line argument
const dbType = process.argv[2] || 'mongo';
console.log(`Starting server with DB: ${dbType}`);

async function startServer() {
  if (dbType === 'postgres') {
    // No need to connect here, Sequelize handles connection in repo
    setRepository('postgres');
    console.log('Using PostgreSQL backend');
  } else {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    setRepository('mongo');
    console.log('MongoDB connected!');
  }

  // Routes
  app.use('/api/reviews', require('./routes/review'));

  const PORT = process.env.PORT || 5001;
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});