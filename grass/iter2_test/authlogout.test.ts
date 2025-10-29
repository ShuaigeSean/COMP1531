import request from 'sync-request-curl';
import config from '../config.json';

const port = config.port;
const url = config.url;

const clear = () => {
  request('DELETE', `${url}:${port}/v1/clear`);
};

describe('HTTP test for POST /v1/admin/auth/logout', () => {
    let token: string;
    beforeEach(() => {
      clear();
      const response = request('POST', `${url}:${port}/v1/admin/auth/register`, {
        json: {
          email: 'abc@example.com',
          password: 'password1',
          nameFirst: 'firstname',
          nameLast: 'lastname'
        },
        timeout: 100
      });
      const bodyObj = JSON.parse(response.body as string);
      token = bodyObj.token;
    });
  
    test('Test for invalid token', () => {
      const res = request('POST', `${url}:${port}/v1/admin/user/logout`, {
        json: {
          token: 'INVALID TOKEN'
        },
        timeout: 100
      });
      expect(res.statusCode).toStrictEqual(401);
      expect(JSON.parse(res.body.toString())).toStrictEqual({ error: expect.any(String) });
    });
  
    test('Test for valid token', () => {
      let res = request('POST', `${url}:${port}/v1/admin/auth/logout`, {
        json: {
          token: token
        },
        timeout: 100
      });
      expect(res.statusCode).toStrictEqual(200);
      expect(JSON.parse(res.body.toString())).toStrictEqual({});
    });
  });
  