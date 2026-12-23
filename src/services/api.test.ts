import MockAdapter from 'axios-mock-adapter';
import { createAPI } from './api';
import { dropToken, saveToken } from './token';

describe('Service: api', () => {
  it('should add the token to the request headers', async () => {
    saveToken('secret');
    const api = createAPI();
    new MockAdapter(api).onGet('/offers').reply(200, []);

    const response = await api.get('/offers');

    expect(response.config.headers['x-token']).toBe('secret');
    dropToken();
  });
});
