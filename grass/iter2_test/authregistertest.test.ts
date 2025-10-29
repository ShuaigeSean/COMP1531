import request from 'sync-request-curl';
import config from '../../project-backend/src/config.json';


const port = config.port;
const url = config.url;

const clear = () => {
  request('DELETE', `${url}:${port}/v1/clear`);
};

beforeEach(() => {
  clear();
});

console.log(`Current URL: ${config.url}`);
console.log(`Current Port: ${config.port}`);
// describe('HTTP test /v1/admin/auth/register', () => {
    test('Test success userId ordering', () => {
        const firstRes = request('POST', `${url}:${port}/v1/admin/auth/register`, {
          json: {
            email: 'abc@example.com',
            password: 'password1',
            nameFirst: 'firstname',
            nameLast: 'lasname'
          },
          timeout: 100
        });
        
        const firstUser = JSON.parse(firstRes.body as string);

        const secondRes = request('POST', `${url}:${port}/v1/admin/auth/register`, {
          json: {
            email: 'xyz@example.com',
            password: 'password1',
            nameFirst: 'firstname',
            nameLast: 'lasname'
          },
          timeout: 100
        });
        const secondUser = JSON.parse(secondRes.body as string);

        expect(firstRes.statusCode).toStrictEqual(200);
        expect(secondRes.statusCode).toStrictEqual(200);
        expect(secondUser.token).not.toBe(firstUser.token);
    });

//     test('should return an error for email already in use', () => {
//       const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//         json: {
//           email: 'first@example.com',
//           password: 'Password123',
//           nameFirst: 'Claudia',
//           nameLast: 'Wang'
//         },
//         timeout: 100
//       });
//       const bodyObj = JSON.parse(res.body as string);
//       expect(res.statusCode).toStrictEqual(400);
//       expect(bodyObj).toStrictEqual({ token: expect.any(String) });
//     });
  
//     test('should return an error for invalid email format', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//           json: {
//             email: 'invalid-email',
//             password: 'Password123',
//             nameFirst: 'Claudia',
//             nameLast: 'Wang'
//           },
//           timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ token: expect.any(String) });
//     });

//     test('invalid password', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//           json: {
//             email: 'validemail@example.com',
//             password: 'short1',
//             nameFirst: 'Claudia',
//             nameLast: 'Wang'
//           },
//           timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ token: expect.any(String) });
//     });

//     test('Error handling for invalid name', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//           json: {
//             email: 'validemail@example.com',
//             password: 'short1',
//             nameFirst: 'Claudia@',
//             nameLast: 'Wang'
//           },
//           timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ token: expect.any(String) });
//     });

//     // Test: First name shorter than 2 characters should return an error
//     test('should return an error for first name less than 2 characters', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//         json: {
//             email: 'validemail@example.com',
//             password: 'Password123',
//             nameFirst: 'C',
//             nameLast: 'Wang'
//         },
//         timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ error: 'First Name must be between 2 and 20 characters.' });
//     });

//     // Test: First name longer than 20 characters should return an error
//     test('should return an error for first name more than 20 characters', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//         json: {
//             email: 'validemail@example.com',
//             password: 'Password123',
//             nameFirst: 'ClaudiaWangIsTooLongForTesting',
//             nameLast: 'Wang'
//         },
//         timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ error: 'First Name must be between 2 and 20 characters.' });
//     });

//     // Test: Last name with invalid characters should return an error
//     test('should return an error for last name with invalid characters', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//         json: {
//             email: 'validemail@example.com',
//             password: 'Password123',
//             nameFirst: 'Claudia',
//             nameLast: 'Wang@'
//         },
//         timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ error: 'Last Name contains invalid characters.' });
//     });

//     // Test: Last name shorter than 2 characters should return an error
//     test('should return an error for last name less than 2 characters', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//         json: {
//             email: 'validemail@example.com',
//             password: 'Password123',
//             nameFirst: 'Claudia',
//             nameLast: 'W'
//         },
//         timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ error: 'Last Name must be between 2 and 20 characters.' });
//     });

//     // Test: Last name longer than 20 characters should return an error
//     test('should return an error for last name more than 20 characters', () => {
//         const res = request('POST', `${url}:${port}/v1/admin/auth/register`, {
//         json: {
//             email: 'validemail@example.com',
//             password: 'Password123',
//             nameFirst: 'Claudia',
//             nameLast: 'WangLongLastNameForTesting'
//         },
//         timeout: 100
//         });
//         const bodyObj = JSON.parse(res.body as string);
//         expect(res.statusCode).toStrictEqual(400);
//         expect(bodyObj).toStrictEqual({ error: 'Last Name must be between 2 and 20 characters.' });
//     });
  
// });