'use strict';
const bcrypt = require('bcrypt');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Create test organisation
    await queryInterface.bulkInsert('organisations', [
      {
        name: 'Test Organisation',
        created_at: new Date()
      }
    ]);

    // Find the created organisation
    const [orgs] = await queryInterface.sequelize.query(
      "SELECT id FROM organisations WHERE name = 'Test Organisation' LIMIT 1"
    );
    const orgId = orgs[0].id;

    // Create test user
    const password_hash = await bcrypt.hash('password123', 10);
    await queryInterface.bulkInsert('users', [
      {
        organisation_id: orgId,
        email: 'admin@test.com',
        password_hash,
        name: 'Admin User',
        created_at: new Date()
      }
    ]);

    // Create test employees
    await queryInterface.bulkInsert('employees', [
      {
        organisation_id: orgId,
        first_name: 'John',
        last_name: 'Doe',
        email: 'john.doe@test.com',
        phone: '123-456-7890',
        created_at: new Date()
      },
      {
        organisation_id: orgId,
        first_name: 'Jane',
        last_name: 'Smith',
        email: 'jane.smith@test.com',
        phone: '123-456-7891',
        created_at: new Date()
      }
    ]);

    // Create test teams
    await queryInterface.bulkInsert('teams', [
      {
        organisation_id: orgId,
        name: 'Development Team',
        description: 'Software development team',
        created_at: new Date()
      },
      {
        organisation_id: orgId,
        name: 'Marketing Team',
        description: 'Marketing and sales team',
        created_at: new Date()
      }
    ]);
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('employee_teams', null, {});
    await queryInterface.bulkDelete('logs', null, {});
    await queryInterface.bulkDelete('employees', null, {});
    await queryInterface.bulkDelete('teams', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('organisations', null, {});
  }
};

