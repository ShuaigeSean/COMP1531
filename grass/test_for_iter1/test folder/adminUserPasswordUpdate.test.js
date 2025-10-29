// Import necessary functions from auth.js and other.js
const { adminUserPasswordUpdate } = require('../auth.ts');
const { clear } = require('../other.ts');
const { adminAuthRegister, adminAuthLogin } = require('../auth.ts');

// Reset the data before each test
beforeEach(() => {
  clear();
  // Register sample users
  const user1 = adminAuthRegister('jessica@example.com', 'OldPass123', 'Jessica', 'Zhang');
  const user2 = adminAuthRegister('claudia@example.com', 'OldPass456', 'Claudia', 'Wang');
});

// Test suite for adminUserPasswordUpdate function
describe('adminUserPasswordUpdate', () => {
  // Test: Should successfully update the user's password
  test('should successfully update the password', () => {
    const change = adminUserPasswordUpdate(1, 'OldPass123', 'NewPass123');
    const result = adminAuthLogin('jessica@example.com', 'NewPass123');
    expect(result).toEqual({ authUserId: 1 });
    expect(change).toEqual({});
  });

  // Test: Should return an error for non-existent user
  test('should return an error if the user does not exist', () => {
    const result = adminUserPasswordUpdate(999, 'OldPass123', 'NewPass123!');
    expect(result).toEqual({ error: 'User does not exist.' });
  });

  // Test: Should return an error for incorrect old password
  test('should return an error if the old password is incorrect', () => {
    const result = adminUserPasswordUpdate(1, 'WrongOldPassword', 'NewPass123!');
    expect(result).toEqual({ error: 'Old password is incorrect.' });
  });

  // Test: Should return an error for incorrect old password (another user)
  test('should return an error if the old password is incorrect', () => {
    const result = adminUserPasswordUpdate(2, 'WrongOldPassword', 'NewPass456!');
    expect(result).toEqual({ error: 'Old password is incorrect.' });
  });

  // Test: Should return an error if the new password has been used before
  test('should return an error if the new password has been used before', () => {
    const result = adminUserPasswordUpdate(1, 'OldPass123', 'OldPass123');
    expect(result).toEqual({ error: 'New password has already been used before.' });
  });

  // Test: Should return an error for reusing a previously used password
  test('should return an error if the new password has been used before', () => {
    const change = adminUserPasswordUpdate(1, 'OldPass123', 'NewPass123');
    const result = adminAuthLogin('jessica@example.com', 'NewPass123');
    expect(result).toEqual({ authUserId: 1 });
    expect(change).toEqual({});
    const changeback = adminUserPasswordUpdate(1, 'NewPass123', 'OldPass123');
    expect(changeback).toEqual({ error: 'New password has already been used before.' });
  });

  // Test: Should return an error if the new password is less than 8 characters
  test('should return an error if the new password is less than 8 characters', () => {
    const result = adminUserPasswordUpdate(1, 'OldPass123', 'Short1');
    expect(result).toEqual({ error: 'Password must be at least 8 characters long.' });
  });

  // Test: Should return an error if the new password does not contain a number
  test('should return an error if the new password does not contain a number', () => {
    const result = adminUserPasswordUpdate(2, 'OldPass456', 'NoNumber');
    expect(result).toEqual({ error: 'Password must contain at least one letter and one number.' });
  });

  // Test: Should return an error if the new password does not contain a letter
  test('should return an error if the new password does not contain a letter', () => {
    const result = adminUserPasswordUpdate(2, 'OldPass456', '12345678');
    expect(result).toEqual({ error: 'Password must contain at least one letter and one number.' });
  });
});
