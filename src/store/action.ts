import { createAction } from '@reduxjs/toolkit';
import { Offers } from '../types/offer';
import { AuthorizationStatus } from '../const';

export const changeCity = createAction<string>('offers/changeCity');
export const fillOffers = createAction<Offers>('offers/fillOffers');
export const requireAuthorization = createAction<AuthorizationStatus>(
  'user/requireAuthorization'
);
export const setUserEmail = createAction<string | null>('user/setUserEmail');
