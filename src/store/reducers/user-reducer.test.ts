import { AuthorizationStatus } from '../../const';
import { requireAuthorization, setUserEmail } from '../action';
import userReducer from './user-reducer';

describe('Reducer: user', () => {
  const state = { authorizationStatus: AuthorizationStatus.Unknown, userEmail: null };

  it('should change the authorization status', () => {
    const result = userReducer(state, requireAuthorization(AuthorizationStatus.Auth));

    expect(result.authorizationStatus).toBe(AuthorizationStatus.Auth);
  });

  it('should save the email', () => {
    expect(userReducer(state, setUserEmail('test@test.ru')).userEmail).toBe('test@test.ru');
  });
});
