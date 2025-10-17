const express = require('express');
const { errorHandler } = require('./middleware/error.middleware');
const userRoutes = require('./routes/user.routes');
const postRoutes = require('./routes/post.routes');

const app = express();

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

app.get('/health', (_req, res) => res.json({ ok: true }));

app.use(errorHandler);

module.exports = app;


