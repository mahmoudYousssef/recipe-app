// Vercel serverless entry point for the recipe-app API.
const mongoose = require('mongoose');
const app = require('../server.js');

mongoose.set('bufferTimeoutMS', 25000);

module.exports = async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    try {
      await mongoose.connection.asPromise();
    } catch (err) {
      console.error('MongoDB connection failed:', err.message);
    }
  }
  return app(req, res);
};
