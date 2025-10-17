const { createUser, getUserByEmail } = require('../services/user.service');

async function register(req, res, next) {
  try {
    const user = await createUser(req.body);
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

async function getByEmail(req, res, next) {
  try {
    const user = await getUserByEmail(req.params.email);
    if (!user) return res.sendStatus(404);
    res.json(user);
  } catch (err) {
    next(err);
  }
}

module.exports = { register, getByEmail };


