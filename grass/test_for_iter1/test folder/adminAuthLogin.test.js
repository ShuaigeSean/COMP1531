
// Import login and registration functions from auth.js
const { adminAuthLogin } = require('../auth.ts');
const { adminAuthRegister } = require('../auth.ts');

// Import clear function from other.js to reset the system state before tests
const { clear } = require('../other.ts');

// Test suite for the adminAuthLogin function
describe('adminAuthLogin Tests', () => {
  // Reset the system state and register sample users before each test
  beforeEach(() => {
    clear();
    // Register two sample users for login tests
    adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
    adminAuthRegister('validemail2@example.com', 'Password123', 'Claudia', 'Wang');
  });

  // Test suite for error handling scenarios in login
  describe('Error handling for Login', () => {
    // Test: login with a non-existent email should return an error
    test('should return an error for not exist email', () => {
      const result = adminAuthLogin('nonexistent@example.com', 'Password123');
      expect(result).toEqual({ error: 'Email address does not exist.' });
    });

    // Test: login with an incorrect password should return an error
    test('should return an error for incorrect password', () => {
      const result = adminAuthLogin('validemail@example.com', 'WrongPassword123');
      expect(result).toEqual({ error: 'Password is not correct for the given email.' });
    });
  });

  // Test suite for successful login scenarios
  describe('successful Login', () => {
    // Test: login with correct email and password should return the user's authUserId
    test('should return authUserId for correct email and password', () => {
      const result = adminAuthLogin('validemail@example.com', 'Password123');
      expect(result).toEqual({ authUserId: 1 });
    });

    // Test: login with another valid user's email and password should return the correct authUserId
    test('should return authUserId for correct email and password', () => {
      const result2 = adminAuthLogin('validemail2@example.com', 'Password123');
      expect(result2).toEqual({ authUserId: 2 });
    });
  });
});
