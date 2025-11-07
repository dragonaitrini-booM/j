// backend/app.ts
import express from 'express';
import agentRoutes from './src/routes/agent.routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', agentRoutes);

// Root endpoint for health check
app.get('/', (req, res) => {
  res.send('Jogania Platform Backend is running!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
