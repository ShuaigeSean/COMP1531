// Import necessary functions for user registration and clearing the system state
import { adminAuthRegister } from '../auth.ts';
import { clear } from '../other.ts';

// Test suite for the clear function
describe('Clear Function Test', () => {
  // Test: Re-registering with the same email after clearing the system should be successful
  test('Re-registering with the same email after clearing is successful', () => {
    // Clear the system state before starting the test
    clear();

    // First registration attempt
    const firstUser = adminAuthRegister('first@example.com', 'Password123', 'Claudia', 'Wang');
    expect(firstUser).toEqual({ authUserId: 1 });

    // Second registration attempt with the same email should fail (email already in use)
    const secondUser = adminAuthRegister('first@example.com', 'Password456', 'Claudia', 'Wang');
    expect(secondUser).toEqual({ error: 'Email address is already used by another user.' });

    // Clear the system state again
    clear();

    // Re-registration with the same email after clearing should succeed
    const re_secondUser = adminAuthRegister('first@example.com', 'Password456', 'Claudia', 'Wang');
    expect(re_secondUser).toEqual({ authUserId: 1 });
  });
});
