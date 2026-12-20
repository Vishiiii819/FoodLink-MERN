const mongoose = require('mongoose');

async function connectDatabase() {
  const connectionString = process.env.MONGODB_URI || process.env.MONGO_URL;

  if (!connectionString) {
    throw new Error('MONGODB_URI or MONGO_URL is required. Add it to server/.env.');
  }

  await mongoose.connect(connectionString);
  return mongoose.connection;
}

module.exports = connectDatabase;
