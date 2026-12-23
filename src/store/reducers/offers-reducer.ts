import { createReducer } from '@reduxjs/toolkit';
import { Offers } from '../../types/offer';
import { changeCity } from '../action';
import { changeFavoriteStatusAction, fetchOffersAction } from '../api-actions';
import { DEFAULT_CITY } from '../../const';

type OffersState = {
  city: string;
  offers: Offers;
  isOffersLoading: boolean;
  hasError: boolean;
};

const initialState: OffersState = {
  city: DEFAULT_CITY,
  offers: [],
  isOffersLoading: false,
  hasError: false,
};

const offersReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(changeCity, (state, action) => {
      state.city = action.payload;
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
    .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
      const { offerId, isFavorite } = action.payload;

      state.offers.forEach((offer) => {
        if (offer.id === offerId) {
          offer.isFavorite = isFavorite;
        }
      });
    });
});

export default offersReducer;
