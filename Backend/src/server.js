const app = require('./app');
const { connectToDatabase } = require('./config/db');
const { port } = require('./config/env');
const { logInfo, logError } = require('./utils/logger');

async function start() {
  try {
    await connectToDatabase();
    app.listen(port, () => logInfo(`Server listening on :${port}`));
  } catch (err) {
    logError('Failed to start server', err);
    process.exit(1);
  }
}

start();


