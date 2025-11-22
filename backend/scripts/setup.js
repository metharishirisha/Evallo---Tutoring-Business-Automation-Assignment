/**
 * Setup script to help initialize the database
 * Run: node scripts/setup.js
 */

const { execSync } = require('child_process');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('HRMS Setup Script');
console.log('==================\n');

console.log('This script will:');
console.log('1. Run database migrations');
console.log('2. (Optional) Seed test data\n');

rl.question('Do you want to run migrations? (y/n): ', (answer) => {
  if (answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes') {
    try {
      console.log('\nRunning migrations...');
      execSync('npx sequelize-cli db:migrate', { stdio: 'inherit' });
      console.log('\n✓ Migrations completed successfully!');
    } catch (error) {
      console.error('\n✗ Migration failed. Please check your database connection and .env file.');
      process.exit(1);
    }
  }

  rl.question('\nDo you want to seed test data? (y/n): ', (seedAnswer) => {
    if (seedAnswer.toLowerCase() === 'y' || seedAnswer.toLowerCase() === 'yes') {
      try {
        console.log('\nSeeding test data...');
        execSync('npx sequelize-cli db:seed:all', { stdio: 'inherit' });
        console.log('\n✓ Test data seeded successfully!');
        console.log('\nTest credentials:');
        console.log('Email: admin@test.com');
        console.log('Password: password123');
      } catch (error) {
        console.error('\n✗ Seeding failed.');
        process.exit(1);
      }
    }

    console.log('\n✓ Setup complete!');
    console.log('\nNext steps:');
    console.log('1. Start backend: cd backend && npm run dev');
    console.log('2. Start frontend: cd frontend && npm run dev');
    rl.close();
  });
});

