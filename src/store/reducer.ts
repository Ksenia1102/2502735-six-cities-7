import { createReducer } from '@reduxjs/toolkit';
import { Offers } from '../types/offer';
import { AuthorizationStatus } from '../const';
import { changeCity, fillOffers, requireAuthorization, setUserEmail } from './action';
import { fetchOffersAction } from './api-actions';

type InitialState = {
  city: string;
  offers: Offers;
  isOffersLoading: boolean;
  hasError: boolean;
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
};

const initialState: InitialState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  hasError: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      state.offers = action.payload;
    })
    .addCase(fetchOffersAction.pending, (state) => {
      state.isOffersLoading = true;
      state.hasError = false;
    })
    .addCase(fetchOffersAction.fulfilled, (state, action) => {
      state.offers = action.payload;
      state.isOffersLoading = false;
    })
    .addCase(fetchOffersAction.rejected, (state) => {
      state.isOffersLoading = false;
      state.hasError = true;
    })
    .addCase(requireAuthorization, (state, action) => {
      state.authorizationStatus = action.payload;
    })
    .addCase(setUserEmail, (state, action) => {
      state.userEmail = action.payload;
    });
});

export { initialState };
export default reducer;
