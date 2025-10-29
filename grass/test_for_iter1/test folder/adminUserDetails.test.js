// Import functions for user details, registration, and login from auth.js
const { adminUserDetails } = require('../auth.ts');
const { adminAuthRegister, adminAuthLogin } = require('../auth.ts');
// Import clear function to reset system state from other.js
const { clear } = require('../other.ts');

// Test suite for adminUserDetails function
describe('adminUserDetails Tests', () => {
  // Reset the data before each test to ensure a clean state
  beforeEach(() => {
    clear();
  });

  // Test suite for invalid user scenarios
  describe('Invalid User Tests', () => {
    // Test: Should return an error when the authUserId does not exist
    test('Should return an error for non-existent authUserId', () => {
      const result = adminUserDetails(999); // Invalid user ID
      expect(result).toEqual({ error: 'User does not exist.' });
    });
  });

  // Test suite for valid user scenarios
  describe('Valid User Details Tests', () => {
    // Test: Should return correct user details for a valid user
    test('Should return correct user details for a valid user', () => {
      const user1 = adminAuthRegister('jessica@example.com', 'Password123', 'Jessica', 'Zhang');
      const user2 = adminAuthRegister('claudia@example.com', 'Password456', 'Claudia', 'Wang');

      const result1 = adminUserDetails(1);
      expect(result1).toEqual({
        user: {
          userId: user1.authUserId,
          name: 'Jessica Zhang',
          email: 'jessica@example.com',
          numSuccessfulLogins: 1, // Registration counts as a successful login
          numFailedPasswordsSinceLastLogin: 0,
        }
      });

      const result2 = adminUserDetails(2);
      expect(result2).toEqual({
        user: {
          userId: user2.authUserId,
          name: 'Claudia Wang',
          email: 'claudia@example.com',
          numSuccessfulLogins: 1, // Registration counts as a successful login
          numFailedPasswordsSinceLastLogin: 0,
        }
      });
    });

    // Test: Should update the number of successful logins after multiple logins
    test('Should update successful logins after multiple logins', () => {
      const user = adminAuthRegister('claudia@example.com', 'SecurePass456', 'Mike', 'Johnson');

      // First login (registration counts as the first login)
      adminAuthLogin('claudia@example.com', 'SecurePass456'); // Successful login

      const result = adminUserDetails(user.authUserId);
      expect(result.user.numSuccessfulLogins).toBe(2); // Increments to 2 after successful login
      expect(result.user.numFailedPasswordsSinceLastLogin).toBe(0); // No failed attempts
    });

    // Test: Should count failed password attempts for a user
    test('Should count failed password attempts', () => {
      const user = adminAuthRegister('claudia@example.com', 'MyPassword789', 'Claudia', 'Wang');

      // Try two failed login attempts
      adminAuthLogin('claudia@example.com', 'WrongPassword');
      adminAuthLogin('claudia@example.com', 'AnotherWrongPassword');

      const result = adminUserDetails(user.authUserId);
      expect(result.user.numFailedPasswordsSinceLastLogin).toBe(2); // Count failed attempts
    });

    // Test: Should reset failed password attempts after a successful login
    test('Should reset failed attempts after a successful login', () => {
      const user = adminAuthRegister('claudia@example.com', 'password123', 'Claudia', 'Wang');

      // Two failed login attempts
      adminAuthLogin('claudia@example.com', 'IncorrectPassword');
      adminAuthLogin('claudia@example.com', 'AnotherWrongPass');

      // Successful login
      adminAuthLogin('claudia@example.com', 'password123');

      const result = adminUserDetails(user.authUserId);
      expect(result.user.numFailedPasswordsSinceLastLogin).toBe(0); // Failed attempts reset after success
      expect(result.user.numSuccessfulLogins).toBe(2); // Increment successful login count
    });
  });
});
