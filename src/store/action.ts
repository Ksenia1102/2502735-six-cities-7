import { createAction } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../const';

export const changeCity = createAction<string>('offers/changeCity');
export const requireAuthorization = createAction<AuthorizationStatus>(
  'user/requireAuthorization'
);
export const setUserEmail = createAction<string | null>('user/setUserEmail');
