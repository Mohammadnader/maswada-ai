import { sequelize } from './sequelize';
import { config } from '../config/env';
import '../models/Note'; // Import to register model

async function sync() {
  if (config.nodeEnv === 'production') {
    console.error('❌ db:sync with alter:true should NOT be run in production. Use proper migrations instead.');
    process.exit(1);
  }

  try {
    console.log('🔄 Syncing database...');
    await sequelize.sync({ force: false, alter: true });
    console.log('✅ Database synchronized successfully');
    process.exit(0);
  } catch (error) {
    console.error('❌ Database sync failed:', error);
    process.exit(1);
  }
}

sync();

