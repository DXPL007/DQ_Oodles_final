const { Sequelize } = require('sequelize');
const db = require('../app/models/index.js'); // Import db object from index.js

const UserModel = db.User;
const chalk = require('chalk');

// User seeder function
async function createUser(User, userData = null) {
  const defaultUserData = {
    first_name: 'John',
    last_name: 'Doe',
    email: 'john.doe@example.com',
    password: 'password123',
    phone_number: '1234567890',
    gender: 'male',
    status: 'active',
    role: 'admin',
  };

  // Use provided userData or default
  const finalUserData = userData || defaultUserData;

  let user = await User.findOne({ where: { email: finalUserData.email } });
  if (user) {
    await user.update(finalUserData);
    console.log(chalk.green('✅ User updated successfully:'), finalUserData.email);
    return user;
  } else {
    const newUser = await User.create(finalUserData);
    console.log(chalk.green('✅ User created successfully:'), finalUserData.email);
    return newUser;
  }
}

// Multiple users seeder function
async function createMultipleUsers(User, usersData = []) {
  const users = [];
  
  if (usersData.length === 0) {
    // Create default users if no data provided
    const defaultUsers = [
      {
        first_name: 'John',
        last_name: 'Doe',
        email: 'john.doe@example.com',
        password: 'password123',
        phone_number: '1234567890',
        gender: 'male',
        status: 'active',
        role: 'admin',
      },
      {
        first_name: 'Jane',
        last_name: 'Smith',
        email: 'jane.smith@example.com',
        password: 'password123',
        phone_number: '0987654321',
        gender: 'female',
        status: 'active',
        role: 'user',
      },
      {
        first_name: 'Admin',
        last_name: 'User',
        email: 'admin@example.com',
        password: 'admin123',
        phone_number: '1111111111',
        gender: 'male',
        status: 'active',
        role: 'admin',
      },
      {
        first_name: 'Dev',
        last_name: 'Tester',
        email: 'dev@test.com',
        password: 'dev123',
        phone_number: '9999999999',
        gender: 'male',
        status: 'active',
        role: 'admin',
      }
    ];
    usersData = defaultUsers;
  }

  for (const userData of usersData) {
    try {
      const user = await createUser(User, userData);
      users.push(user);
    } catch (error) {
      console.error(chalk.red('❌ Error creating user:'), userData.email, error.message);
    }
  }

  return users;
}

// Main seeding function
async function seedUsers() {
  try {
    console.log(chalk.blue('🌱 Starting user seeding...'));
    
    // Create default users
    const users = await createMultipleUsers(UserModel);
    
    console.log(chalk.green('✅ User seeding completed successfully.'));
    console.log(chalk.blue('📊 Total users created/updated:'), users.length);
    
    return users;
  } catch (error) {
    console.error(chalk.red('❌ User seeding failed!'));
    console.error(chalk.yellow('Error Message:'), error.message);
    console.error(chalk.yellow('Error Stack:'), error.stack);
    if (error.original) {
      console.error(chalk.yellow('Postgres Original Error:'), error.original);
    }
    if (error.sql) {
      console.error(chalk.yellow('Failed SQL:'), error.sql);
    }
  } finally {
    // Don't close connection here - let the main app handle it
  }
}

// Export functions for use in other files
module.exports = {
  createUser,
  createMultipleUsers,
  seedUsers
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedUsers();
}