require('dotenv').config();
const app = require('./app');
const connectDatabase = require('./config/database');

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must contain at least 32 characters.');
  }

  await connectDatabase();
  const port = Number(process.env.PORT || 8080);
  const server = app.listen(port, () => {
    process.stdout.write(`FoodLink API is running on port ${port}.\n`);
  });

  const shutdown = async () => {
    server.close(async () => {
      const mongoose = require('mongoose');
      await mongoose.connection.close();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch(error => {
  process.stderr.write(`${error.message}\n`);
  process.exit(1);
});
