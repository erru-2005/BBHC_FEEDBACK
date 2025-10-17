const mongoose = require('mongoose');
const { mongodbUri } = require('./env');

async function connectToDatabase() {
  await mongoose.connect(mongodbUri, {
    autoIndex: true,
  });
}

module.exports = { connectToDatabase };


