// Import quiz-related functions from quiz.js
const {
  adminQuizList,
  adminQuizCreate,
  adminQuizRemove
} = require('../../quiz.js');

// Import user details and authentication functions from auth.js
const { adminUserDetails } = require('../../auth.js');
const { adminAuthRegister, adminAuthLogin } = require('../../auth.js');

// Import the clear function from other.js to reset the system state
const { clear } = require('../../other.js');

// Test suite for the AdminQuizCreate function
describe('AdminQuizCreate tests', () => {
  // Reset system state before each test and register two sample users
  beforeEach(() => {
    clear();
    const authUser1 = adminAuthRegister('jessica@example.com', 'OldPass123', 'Jessica', 'Zhang');
    const authUser2 = adminAuthRegister('claudia@example.com', 'OldPass456', 'Claudia', 'Wang');
  });

  // Test: Successfully create 3 quizzes for two separate users
  test('should create 3 quiz succesfully for two seperate users', () => {
    const result = adminQuizCreate(1, 'Quiz 1', 'A simple quiz');
    expect(result).toEqual({ quizId: 1 });
    const result2 = adminQuizCreate(2, 'Quiz 2', 'A simple quiz');
    expect(result2).toEqual({ quizId: 2 });
    const result3 = adminQuizCreate(1, 'Quiz 3', 'A simple quiz');
    expect(result3).toEqual({ quizId: 3 });
  });

  // Test: AuthUserId is not a valid user
  test('AuthUserId is not a valid user: ', () => {
    const result = adminQuizCreate(6, 'test6', 'This is a very good quiz!');
    expect(result).toEqual({ error: 'User does not exist.' });
  });

  // Test: Quiz name contains invalid characters
  test('Name contains invalid characters. Valid characters are alphanumeric and spaces: ', () => {
    const result = adminQuizCreate(1, '!@#$#$%%', 'This is a very good quiz!');
    expect(result).toEqual({ error: 'Name contains invalid characters. Valid characters are alphanumeric and spaces.' });
  });

  // Test: Quiz name is less than 3 characters long
  test('Name is less than 3 characters long: ', () => {
    const result = adminQuizCreate(1, 't', 'This is a very good quiz!');
    expect(result).toEqual({ error: 'Name is either less than 3 characters long or more than 30 characters long.' });
  });

  // Test: Quiz name is more than 30 characters long
  test('Name is more than 30 characters long: ', () => {
    const result = adminQuizCreate(1,
      'tsdfjsadfjsdlkfjlasdjflkasdnckmsdnkfsajdlfajwafasdknflkasdflasddjfawhefiuwahfsdkfasdfasdjkffsdfasdfdfasdfasddfasdfasfsdaf',
      'This is a very good quiz!');
    expect(result).toEqual({ error: 'Name is either less than 3 characters long or more than 30 characters long.' });
  });

  // Test: Quiz name is already used by the same user for another quiz
  test('Name is already used by the current logged in user for another quiz: ', () => {
    const first_result = adminQuizCreate(1, 'test1', 'This is a very good quiz!');
    const second_result = adminQuizCreate(1, 'test1', 'This is a very good quiz!');
    expect(first_result).toEqual({ quizId: 1 });
    expect(second_result).toEqual({ error: 'Name is already used by the current logged in user for another quiz.' });
  });

  // Test: Quiz description is more than 100 characters in length
  test('Description is more than 100 characters in length (note: empty strings are OK): ', () => {
    const result = adminQuizCreate(1, 'test8', 'This is a very good quiz!kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk');
    expect(result).toEqual({ error: 'Description is more than 100 characters in length (note: empty strings are OK).' });
  });

  // Test: Successfully create a quiz with an empty description
  test('Empty description: ', () => {
    const result9 = adminQuizCreate(1, 'test9', '');
    expect(result9).toEqual({
      quizId: 1
    });
  });
});

// Test suite for the AdminQuizList function
describe('adminQuizList tests', () => {
  // Reset sustem state before each test and register two sample users
  beforeEach(() => {
    clear();
    const authUser1 = adminAuthRegister('jessica@example.com', 'OldPass123', 'Jessica', 'Zhang');
    const authUser2 = adminAuthRegister('claudia@example.com', 'OldPass456', 'Claudia', 'Wang');
  });

  // Test: Successfully retrieve a list of quizzes created by a user
  test('Successful operations: ', () => {
    const result = adminQuizCreate(1, 'Quiz 1', 'A simple quiz');
    const result2 = adminQuizCreate(2, 'Quiz 2', 'A simple quiz');
    const result3 = adminQuizCreate(1, 'Quiz 3', 'A simple quiz');
    const list = adminQuizList(1);
    expect(list).toEqual(
      { quizzes: [{ name: 'Quiz 1', quizId: 1 }, { name: 'Quiz 3', quizId: 3 }] }
    );
  });
  // Test: Invalid user Id for quiz listing
  test('Invalid AuthorId: ', () => {
    expect(adminQuizList(10)).toEqual({ error: 'User does not exist.' });
  });
});

// Test suite for the AdminQuizRemove function
describe('adminQuizRemove tests', () => {
  // Reset system state before each test and register two sample users
  beforeEach(() => {
    clear();
    const authUser1 = adminAuthRegister('jessica@example.com', 'OldPass123', 'Jessica', 'Zhang');
    const authUser2 = adminAuthRegister('claudia@example.com', 'OldPass456', 'Claudia', 'Wang');
  });

  // Test: Successfully remove a quiz
  test('Successful running1: ', () => {
    const result = adminQuizCreate(1, 'Quiz 1', 'A simple quiz');
    const removeResult = adminQuizRemove(1, result.quizId);
    expect(removeResult).toEqual({});
    const list = adminQuizList(1);
    expect(list.quizzes.length).toBe(0); // No quizzes should remain after removal
  });

  // Test: Attempt to remove a quiz that doesn't belong to the user
  test('should fail to remove a quiz that does not belong to the user', () => {
    const result1 = adminQuizCreate(1, 'Quiz 1', 'A simple quiz');
    const result2 = adminQuizCreate(2, 'Quiz 2', 'Another quiz');
    const removeResult = adminQuizRemove(1, result2.quizId); // User 1 tries to remove User 2's quiz
    expect(removeResult).toEqual({ error: 'Quiz ID does not refer to a quiz that this user owns.' });
  });

  // Test: Invalid user Id for quiz removal
  test('AuthUserId is not a valid user.', () => {
    expect(adminQuizRemove('10', 10)).toEqual({ error: 'User does not exist.' });
  });

  // Test: Invalid quiz Id for removal
  test('Quiz ID does not refer to a valid quiz.', () => {
    expect(adminQuizRemove(1, 1)).toEqual({ error: 'Quiz ID does not exist.' });
  });
});
