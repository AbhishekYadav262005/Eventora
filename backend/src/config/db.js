const mongoose = require('mongoose');


async function connectDatabase(uri) {
  if (!uri) {
    throw new Error('MongoDB connection URI is required.');
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  return mongoose.connection;
}


async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

module.exports = {
  connectDatabase,
  disconnectDatabase,
};