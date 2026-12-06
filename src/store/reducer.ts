import { createReducer } from '@reduxjs/toolkit';
import { Offers } from '../types/offer';
import { changeCity, fillOffers } from './action';

type InitialState = {
  city: string;
  offers: Offers;
};

const initialState: InitialState = {
  city: 'Paris',
  offers: [],
};

const reducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
    })
    .addCase(fillOffers, (state, action) => {
      state.offers = action.payload;
    });
});

export { initialState };
export default reducer;
