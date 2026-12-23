import { dropToken, getToken, saveToken } from './token';

describe('Service: token', () => {
  it('should save, return and drop the token', () => {
    saveToken('secret');
    expect(getToken()).toBe('secret');

    dropToken();
    expect(getToken()).toBe('');
  });
});
