// Import registration function from auth.js
const { adminAuthRegister } = require('../auth.ts');
// Import clear function from other.js to reset the system state before tests
const { clear } = require('../other.ts');
// Import validator for email validation checks
const validator = require('validator');

// Test suite for the adminAuthRegister function
describe('adminAuthRegister function', () => {
  // Reset the system state before each test
  beforeEach(() => {
    clear();
  });

  // Test suite for invalid email scenarios
  describe('invalid email', () => {
    // Test: Registering with an email already in use should return an error
    test('should return an error for email already in use', () => {
      const firstUser = adminAuthRegister('first@example.com', 'Password123', 'Claudia', 'Wang');
      expect(firstUser).toEqual({ authUserId: 1 });
      const secondUser = adminAuthRegister('first@example.com', 'Password456', 'Claudia', 'Wang');
      expect(secondUser).toEqual({ error: 'Email address is already used by another user.' });
    });

    // Test: Registering with an invalid email format should return an error
    test('should return an error for invalid email format', () => {
      const result = adminAuthRegister('invalid-email', 'Password123', 'Claudia', 'Wang');
      expect(result).toEqual({ error: 'Email is not valid.' });
      expect(validator.isEmail('invalid-email')).toBe(false); // Ensure email is invalid using validator
    });
  });

  // Test suite for invalid password scenarios
  describe('invalid password', () => {
    // Test: Registering with a password shorter than 8 characters should return an error
    test('should return an error for password less than 8 characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'short1', 'Claudia', 'Wang');
      expect(result).toEqual({ error: 'Password must be at least 8 characters long.' });
    });

    // Test: Registering with a password without both letters and numbers should return an error
    test('should return an error for password without a number and letter', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password', 'Claudia', 'Wang');
      expect(result).toEqual({ error: 'Password must contain at least one letter and one number.' });
    });
  });

  // Test suite for invalid name scenarios (first and last names)
  describe('Error handling for invalid name', () => {
    // Test: First name with invalid characters should return an error
    test('should return an error for first name with invalid characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password123', 'Claudia@', 'Wang');
      expect(result).toEqual({ error: 'First Name contains invalid characters.' });
    });

    // Test: First name shorter than 2 characters should return an error
    test('should return an error for first name less than 2 characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password123', 'C', 'Wang');
      expect(result).toEqual({ error: 'First Name must be between 2 and 20 characters.' });
    });

    // Test: First name longer than 20 characters should return an error
    test('should return an error for first name more than 20 characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password123', 'ClaudiaWangIsTooLongForTesting', 'Wang');
      expect(result).toEqual({ error: 'First Name must be between 2 and 20 characters.' });
    });

    // Test: Last name with invalid characters should return an error
    test('should return an error for last name with invalid characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password123', 'Claudia', 'Wang@');
      expect(result).toEqual({ error: 'Last Name contains invalid characters.' });
    });

    // Test: Last name shorter than 2 characters should return an error
    test('should return an error for last name less than 2 characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password123', 'Claudia', 'W');
      expect(result).toEqual({ error: 'Last Name must be between 2 and 20 characters.' });
    });

    // Test: Last name longer than 20 characters should return an error
    test('should return an error for last name more than 20 characters', () => {
      const result = adminAuthRegister('validemail@example.com', 'Password123', 'Claudia', 'WangLongLastNameForTesting');
      expect(result).toEqual({ error: 'Last Name must be between 2 and 20 characters.' });
    });
  });

  // Test suite for multiple user registrations
  describe('Multiple User Registration', () => {
    // Test: Successfully register multiple users
    test('should successfully register multiple users', () => {
      const firstUser = adminAuthRegister('first@example.com', 'Password123', 'Claudia', 'Wang');
      const secondUser = adminAuthRegister('second@example.com', 'Password123', 'John', 'Doe');
      expect(secondUser).toEqual({ authUserId: 2 });
    });
  });
});
