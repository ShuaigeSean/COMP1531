// Import functions related to the quiz management from quiz.js
import {
  adminQuizList,
  adminQuizCreate,
  adminQuizRemove,
  adminQuizInfo,
  adminQuizNameUpdate,
  adminQuizDescriptionUpdate
} from '../../quiz.js';

// Import function for registering users from auth.js
import {
  adminAuthRegister
} from '../../auth.js';

// Create sample users and register them with specific emails and passwords
const firstAuthorId = adminAuthRegister('first@example.com', 'Password123', 'Claudia', 'Wang');
const secondAuthorId = adminAuthRegister('second@example.com', 'Password456', 'Sean', 'Yu');
const thirdAuthorId = adminAuthRegister('third@example.com', 'Password789', 'Jinyuan', 'Xie');
const forthAuthorId = adminAuthRegister('forth@example.com', 'Password888', 'Yaqing', 'Zhang');

// Create sample quizzes using the registered user' Ids
const quiz1 = adminQuizCreate(firstAuthorId.authUserId, 'test1', 'This is a very good quiz!');
const quiz2 = adminQuizCreate(secondAuthorId.authUserId, 'test2', 'This is a very bad quiz!');
const quiz3 = adminQuizCreate(thirdAuthorId.authUserId, 'test3', 'This is a moderate quiz.');

// Tests for AdminQuizInfo function to check various scenarios
describe('AdminQuizInfo function tests', () => {
  // Test for invalid user Id
  test('Error test when AuthUserId is not a valid user', () => {
    const error1 = adminQuizInfo(99999, quiz1.quizId);
    expect(error1).toEqual({ error: 'User does not exist.' });
  });

  // Test for invalid quiz Id
  test('Error tests when Quiz Id does not refer to a valid quiz', () => {
    const error2 = adminQuizInfo(firstAuthorId.authUserId, 99999);
    expect(error2).toEqual({ error: 'Quiz ID does not exist.' });
  });

  // Test for unauthorised access to a quiz not owned by the user
  test('Error tests when Quiz ID does not refer to a quiz that this user owns.', () => {
    const error3 = adminQuizInfo(firstAuthorId.authUserId, quiz2.quizId);
    expect(error3).toEqual({ error: 'Quiz ID does not refer to a quiz that this user owns.' });
  });

  // Tests for successful retrieval of quiz1 information
  test('Quiz1 infomation successfully returned', () => {
    const result1 = adminQuizInfo(firstAuthorId.authUserId, quiz1.quizId);
    expect(result1).toEqual({
      quizId: quiz1.quizId,
      name: expect.any(String),
      timeCreated: expect.any(Number),
      timeLastEdited: expect.any(Number),
      description: expect.any(String)
    });
  });

  // Tests for successful retrieval of quiz2 information
  test('Quiz2 infomation successfully returned', () => {
    const result2 = adminQuizInfo(secondAuthorId.authUserId, quiz2.quizId);
    expect(result2).toEqual({
      quizId: quiz2.quizId,
      name: expect.any(String),
      timeCreated: expect.any(Number),
      timeLastEdited: expect.any(Number),
      description: expect.any(String)
    });
  });

  // Tests for successful retrieval of quiz3 information
  test('Quiz3 infomation successfully returned', () => {
    const result3 = adminQuizInfo(thirdAuthorId.authUserId, quiz3.quizId);
    expect(result3).toEqual({
      quizId: quiz3.quizId,
      name: expect.any(String),
      timeCreated: expect.any(Number),
      timeLastEdited: expect.any(Number),
      description: expect.any(String)
    });
  });
});

// Tests for AdminQuizNameUpdate function to verify error handling and successful updates
describe('AdminQuizNameUpdate function tests', () => {
  // Test for invalid user Id
  test('Error test when AuthUserId is not a valid user', () => {
    const error1 = adminQuizNameUpdate(99999, quiz1.quizId, 'test4');
    expect(error1).toEqual({ error: 'User does not exist.' });
  });

  // Test for invalid quiz Id
  test('Error test when Quiz Id does not refer to a valid quiz', () => {
    const error2 = adminQuizNameUpdate(firstAuthorId.authUserId, 99999, 'test4');
    expect(error2).toEqual({ error: 'Quiz ID does not exist.' });
  });

  // Test for unauthorised quiz ownership
  test('Error test when Quiz ID does not refer to a quiz that this user owns.', () => {
    const error3 = adminQuizNameUpdate(firstAuthorId.authUserId, quiz2.quizId, 'test4');
    expect(error3).toEqual({ error: 'Quiz ID does not refer to a quiz that this user owns.' });
  });

  // Test for invalid characters in quiz name
  test('Error test when Name contains invalid characters', () => {
    const error4 = adminQuizNameUpdate(firstAuthorId.authUserId, quiz1.quizId, 'test4@');
    expect(error4).toEqual({ error: 'Name contains invalid characters. Valid characters are alphanumeric and spaces.' });
  });

  // Test for name length validation
  describe('Error test when Name is either less than 3 characters long or more than 30 characters long.', () => {
    test('Error test when name is too short', () => {
      const error5 = adminQuizNameUpdate(firstAuthorId.authUserId, quiz1.quizId, 'te');
      expect(error5).toEqual({ error: 'Name is either less than 3 characters long or more than 30 characters long.' });
    });
    test('Error test when name is too long', () => {
      const error6 = adminQuizNameUpdate(firstAuthorId.authUserId, quiz1.quizId, 'testtesttesttesttesttesttesttesttesttest');
      expect(error6).toEqual({ error: 'Name is either less than 3 characters long or more than 30 characters long.' });
    });
  });

  // Test for duplicate name within the same user's quizzes
  describe('Error tests when Name is already used by the current logged in user for another quiz.', () => {
    test('subtest1', () => {
      const error7 = adminQuizNameUpdate(firstAuthorId.authUserId, quiz1.quizId, 'test1');
      expect(error7).toEqual({ error: 'Name is already used by the current logged in user for another quiz.' });
    });

    test('subtest2', () => {
      const error8 = adminQuizNameUpdate(secondAuthorId.authUserId, quiz2.quizId, 'test1');
      expect(error8).toEqual({ error: 'Name is already used by the current logged in user for another quiz.' });
    });

    test('subtest3', () => {
      const error9 = adminQuizNameUpdate(thirdAuthorId.authUserId, quiz3.quizId, 'test1');
      expect(error9).toEqual({ error: 'Name is already used by the current logged in user for another quiz.' });
    });
  });

  // Tests for successful name update
  describe('name successfully updated', () => {
    test('subtest1', () => {
      const result1 = adminQuizNameUpdate(firstAuthorId.authUserId, quiz1.quizId, 'test4');
      expect(result1).toEqual({});
    });
    test('subtest2', () => {
      const result2 = adminQuizNameUpdate(secondAuthorId.authUserId, quiz2.quizId, 'test5');
      expect(result2).toEqual({});
    });
    test('subtest3', () => {
      const result3 = adminQuizNameUpdate(thirdAuthorId.authUserId, quiz3.quizId, 'test6');
      expect(result3).toEqual({});
    });
  });
});

// Tests for adminQuizDescriptionUpdate function to veryfi error handling and successful updates
describe('adminQuizDescriptionUpdate function tests', () => {
  // Test for invalid user Id
  test('Error test when AuthUserId is not a valid user', () => {
    const error1 = adminQuizDescriptionUpdate(99999, quiz1.quizId, 'This test is not bad!');
    expect(error1).toEqual({ error: 'User does not exist.' });
  });

  // Test for invalid quiz Id
  test('Error test when Quiz Id does not refer to a valid quiz', () => {
    const error2 = adminQuizDescriptionUpdate(firstAuthorId.authUserId, 99999, 'This test is not bad!');
    expect(error2).toEqual({ error: 'Quiz ID does not exist.' });
  });

  // Test for unauthorised quiz ownership
  test('Error test when Quiz ID does not refer to a quiz that this user owns', () => {
    const error3 = adminQuizDescriptionUpdate(firstAuthorId.authUserId, quiz2.quizId, 'This test is not bad!');
    expect(error3).toEqual({ error: 'Quiz ID does not refer to a quiz that this user owns.' });
  });

  // Test for description length validation (max 100 characters allowed)
  test('Error test when Description is more than 100 characters in length', () => {
    const error4 = adminQuizDescriptionUpdate(firstAuthorId.authUserId, quiz1.quizId, 'This test is not bad!0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000');
    expect(error4).toEqual({ error: 'Description is more than 100 characters in length (note: empty strings are OK).' });
  });

  // Tests suite for successful updates to quiz descriptions
  describe('description is successfully updated', () => {
    // Test: successfully updating quiz1 description
    test('subtest1', () => {
      const result1 = adminQuizDescriptionUpdate(firstAuthorId.authUserId, quiz1.quizId, 'This test is not bad!');
      expect(result1).toEqual({});
    });

    // Test: successfully updating quiz2 description
    test('subtest2', () => {
      const result2 = adminQuizDescriptionUpdate(secondAuthorId.authUserId, quiz2.quizId, 'This test is not bad!');
      expect(result2).toEqual({});
    });

    // Test: successfully updating quiz3 description
    test('subtest3', () => {
      const result3 = adminQuizDescriptionUpdate(thirdAuthorId.authUserId, quiz3.quizId, 'This test is not bad!');
      expect(result3).toEqual({});
    });
  });
});
