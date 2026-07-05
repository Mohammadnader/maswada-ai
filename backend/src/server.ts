import { createApp } from './app';
import { config } from './config/env';
import { initializeDatabase } from './db/sequelize';
import './models/Note'; // Register model before database sync

async function start() {
  try {
    // Initialize database
    await initializeDatabase();

    // Create and start Express app
    const app = createApp();
    
    app.listen(config.port, () => {
      console.log(`🚀 Server running on http://localhost:${config.port}`);
      console.log(`📝 Environment: ${config.nodeEnv}`);
      console.log(`🤖 Groq AI: ${config.groq.apiKey ? 'Configured ✓' : 'Not configured (set GROQ_API_KEY)'}`);
      if (config.groq.apiKey) {
        console.log(`🎯 Groq Model: ${config.groq.model}`);
      }
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

start();
