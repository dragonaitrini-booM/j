// backend/src/jobs/queue.js
const Queue = require('bull');

const agentTrainingQueue = new Queue('agent-training', {
  redis: {
    host: process.env.REDIS_HOST || '127.0.0.1',
    port: process.env.REDIS_PORT || 6379,
  },
});

module.exports = agentTrainingQueue;
