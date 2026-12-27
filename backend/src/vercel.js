const app = require('./app');
const env = require('./config/env');
const { initializeDatabase, sequelize } = require('./config/database');
const { ParkingLocation } = require('./models');
const { seedLocations, seedUsers } = require('./scripts/seed');

let bootstrapPromise = null;

const ensureBootstrapped = () => {
  if (!bootstrapPromise) {
    bootstrapPromise = (async () => {
      await initializeDatabase();
      await sequelize.sync();

      if (env.seed.autoSeedOnEmpty) {
        const count = await ParkingLocation.count();
        if (count === 0) {
          console.log('[VERCEL] Empty database detected — seeding initial parking locations...');
          await seedLocations();
          await seedUsers();
        }
      }
    })().catch((error) => {
      bootstrapPromise = null;
      throw error;
    });
  }
  return bootstrapPromise;
};

module.exports = async (req, res) => {
  try {
    await ensureBootstrapped();
  } catch (error) {
    console.error('[VERCEL] Database bootstrap error:', error.message);
    res.statusCode = 503;
    res.setHeader('Content-Type', 'application/json');
    return res.end(
      JSON.stringify({
        error: {
          message: 'Database initialization failed. Check DATABASE_URL and JWT_SECRET on Vercel.',
          statusCode: 503,
        },
      })
    );
  }

  return app(req, res);
};
