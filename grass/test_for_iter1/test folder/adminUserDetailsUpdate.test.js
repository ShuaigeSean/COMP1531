// Import necessary functions from auth.js and other.js
const { adminAuthRegister, adminUserDetailsUpdate, adminUserDetails } = require('../auth.ts');
const { clear } = require('../other.ts');

// Import validator for email validation
const validator = require('validator');

// Test cases for adminUserDetailsUpdate function
describe('adminUserDetailsUpdate function', () => {
  // Reset the state before each test to ensure clean data
  beforeEach(() => {
    clear();
  });

  // Test suite for handling invalid authUserId
  describe('Error handling for invalid authUserId', () => {
    // Test: Should return an error when authUserId does not exist
    test('Should return an error for invalid authUserId', () => {
      const result = adminUserDetailsUpdate(999, 'validemail1@example.com', 'Jessica', 'Zhang');
      expect(result).toEqual({ error: 'User does not exist.' });
    });
  });

  // Test suite for handling invalid email scenarios
  describe('Error handling for invalid email', () => {
    // Test: Should return an error if email is already registered to another user
    test('Should return an error for registered email', () => {
      adminAuthRegister('user1@example.com', 'Password123', 'Jessica', 'Zhang');
      const user2 = adminAuthRegister('user2@example.com', 'Password123', 'Claudia', 'Wang');
      const result = adminUserDetailsUpdate(user2.authUserId, 'user1@example.com', 'Claudia', 'Wang');
      expect(result).toEqual({ error: 'Email is currently used by another user.' });
    });

    // Test: Should return an error for invalid email format
    test('Should return an error for invalid email format', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'invalid-email-format', 'Claudia', 'Wang');
      expect(result).toEqual({ error: 'Email is not valid.' });
      expect(validator.isEmail('invalid-email-format')).toBe(false);
    });
  });

  // Test suite for handling invalid first names
  describe('Error handling for invalid first name', () => {
    // Test: Should return an error for first name containing invalid characters
    test('Should return an error for first name with invalid characters', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newemail@example.com', 'Claudia@', 'Wang');
      expect(result).toEqual({ error: 'First Name contains invalid characters.' });
    });

    // Test: Should return an error for first name less than 2 characters
    test('Should return an error for first name less than 2 characters', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newemail@example.com', 'C', 'Wang');
      expect(result).toEqual({ error: 'First Name must be between 2 and 20 characters.' });
    });

    // Test: Should return an error for first name more than 20 characters
    test('Should return an error for first name more than 20 characters', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newemail@example.com', 'ClaudiaWithMoreThantwentyCharacters', 'Wang');
      expect(result).toEqual({ error: 'First Name must be between 2 and 20 characters.' });
    });
  });

  // Test suite for handling invalid last names
  describe('Error handling for invalid last name', () => {
    // Test: Should return an error for last name containing invalid characters
    test('Should return an error for last name with invalid characters', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newemail@example.com', 'Claudia', 'Wang@');
      expect(result).toEqual({ error: 'Last Name contains invalid characters.' });
    });

    // Test: Should return an error for last name less than 2 characters
    test('Should return an error for last name less than 2 characters', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newemail@example.com', 'Claudia', 'W');
      expect(result).toEqual({ error: 'Last Name must be between 2 and 20 characters.' });
    });

    // Test: Should return an error for last name more than 20 characters
    test('Should return an error for last name more than 20 characters', () => {
      const { authUserId } = adminAuthRegister('validemail@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newemail@example.com', 'Claudia', 'WangWithMoreThantwentyCharacters');
      expect(result).toEqual({ error: 'Last Name must be between 2 and 20 characters.' });
    });
  });

  // Test suite for successful update scenarios
  describe('Successful update', () => {
    // Test: Should successfully update user details
    test('Should update user details', () => {
      const { authUserId } = adminAuthRegister('validemail1@example.com', 'Password123', 'Jessica', 'Zhang');
      const result = adminUserDetailsUpdate(authUserId, 'newvalidemail@example.com', 'Claudia', 'Wang');
      expect(result).toEqual({}); // Expect successful update with no errors

      const updatedUser = adminUserDetails(authUserId).user;
      expect(updatedUser.email).toBe('newvalidemail@example.com');
      expect(updatedUser.name).toBe('Claudia Wang');
    });
  });
});
