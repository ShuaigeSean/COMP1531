import request from 'sync-request-curl';
import config from '../config.json';

const port = config.port;
const url = config.url;

const clear = () => {
  request('DELETE', `${url}:${port}/v1/clear`);
};

describe('HTTP test /v1/admin/auth/login', () => {

    beforeEach(() => {
        request('POST', `${url}:${port}/v1/admin/auth/register`, {
            json: {
            email: 'abc@example.com',
            password: 'password1',
            nameFirst: 'firstname',
            nameLast: 'lastname'
            },
            timeout: 100
        });
    });

    // Test: login with a non-existent email should return an error
    test('should return an error for not exist email', () => {
      const res = request('POST', `${url}:${port}/v1/admin/auth/login`, {
        json: {
          email: 'nonexistent@example.com',
          password: 'Password123'
        },
        timeout: 100
      });
      const bodyObj = JSON.parse(res.body as string);
      expect(res.statusCode).toStrictEqual(400);
      expect(bodyObj).toStrictEqual({ error: 'Email address does not exist.' });
    });

    // Test: login with an incorrect password should return an error
    test('should return an error for incorrect password', () => {
      const res = request('POST', `${url}:${port}/v1/admin/auth/login`, {
        json: {
          email: 'validemail@example.com',
          password: 'WrongPassword123'
        },
        timeout: 100
      });
      const bodyObj = JSON.parse(res.body as string);
      expect(res.statusCode).toStrictEqual(400);
      expect(bodyObj).toStrictEqual({ error: 'Password is not correct for the given email.' });
    });


  // Test suite for successful login scenarios
    test('Test successful login', () => {
        const res = request('POST', `${url}:${port}/v1/admin/auth/login`, {
          json: {
            email: 'abc@example.com',
            password: 'password1'
          },
          timeout: 100
        });
        expect(res.statusCode).toStrictEqual(200);
        expect(JSON.parse(res.body.toString())).toStrictEqual({ token: expect.any(String) });
      });

});
