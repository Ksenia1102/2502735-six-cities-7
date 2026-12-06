import { createAction } from '@reduxjs/toolkit';
import { Offers } from '../types/offer';

export const changeCity = createAction<string>('offers/changeCity');

export const fillOffers = createAction<Offers>('offers/fillOffers');
