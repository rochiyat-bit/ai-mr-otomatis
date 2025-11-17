// Simple script to initialize the database and create tables
const { sequelize } = require('../src/lib/db/sequelize');
const models = require('../src/lib/db/models');

async function initDatabase() {
  try {
    console.log('🔄 Connecting to database...');
    await sequelize.authenticate();
    console.log('✅ Database connection established.');

    console.log('🔄 Synchronizing database models...');
    await sequelize.sync({ force: false, alter: false });
    console.log('✅ Database synchronized successfully.');

    console.log('🎉 Database initialization complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  }
}

initDatabase();
