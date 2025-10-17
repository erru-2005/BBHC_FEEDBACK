const { createPost, listPosts } = require('../services/post.service');

async function create(req, res, next) {
  try {
    const post = await createPost({ ...req.body, author: req.userId });
    res.status(201).json(post);
  } catch (err) {
    next(err);
  }
}

async function list(req, res, next) {
  try {
    const posts = await listPosts();
    res.json(posts);
  } catch (err) {
    next(err);
  }
}

module.exports = { create, list };


