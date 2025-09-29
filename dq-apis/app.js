const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const i18n = require('i18n');
const morgan = require('morgan');
const { syncDatabase } = require('./app/models');

require('module-alias/register');

require('dotenv').config({ path: `.env.${process.env.NODE_ENV}` })

const app = express()

// Auto-run seeders in development mode
const runSeeders = async () => {
  if (process.env.NODE_ENV === 'development') {
    console.log('Running seeders in development mode...')

    try {
      // Import and run seeders using module aliases
      const { seedUsers } = require('@seeders/user.seed.js')
      const { seedCategories } = require('@seeders/category.seed.js')

      // Run seeders in order (without closing connections)
      await seedUsers()
      await seedCategories()

      console.log('All seeders completed successfully!')
    } catch (error) {
      console.log('Seeder error (continuing anyway):', error.message)
    }
    // Note: DB connection stays open for the app to use
  }
}

// Use morgan for logging only in development
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))  // Logs method, URL, status, response time, etc.
}
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"],
  credentials: true
}))

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Import and use the new routes
require('@app/routes/index.routes')(app);

// Legacy routes - can be removed once migration is complete
require('@app/v1/admin/routes')(app);



// 404 handler
app.get('*', function (req, res) {
  res.status(404).send({ message: "Oops, looks like there is no route on the website", error: true });
});

const port = process.env.PORT || 8001

app.listen(port, async () => {
  console.log(`Server is running on port ${port}`)


  // Sync database schema
  await syncDatabase();

  // Run seeders after sync
  await runSeeders();
});