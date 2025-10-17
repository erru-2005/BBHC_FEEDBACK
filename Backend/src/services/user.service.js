const User = require('../models/user.model');

async function createUser(data) {
  const user = await User.create(data);
  return user;
}

async function getUserByEmail(email) {
  return User.findOne({ email });
}

module.exports = { createUser, getUserByEmail };


