const Post = require('../models/post.model');

async function createPost(data) {
  const post = await Post.create(data);
  return post;
}

async function listPosts() {
  return Post.find().populate('author');
}

module.exports = { createPost, listPosts };


