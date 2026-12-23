import { createReducer } from '@reduxjs/toolkit';
import { StatusCodes } from 'http-status-codes';
import { FullOffer, Offers } from '../../types/offer';
import { Review } from '../../types/review';
import { changeFavoriteStatusAction, fetchOfferDetailsAction, postReviewAction } from '../api-actions';

type OfferState = {
  activeOffer: FullOffer | null;
  nearbyOffers: Offers;
  reviews: Review[];
  isOfferLoading: boolean;
  isOfferNotFound: boolean;
  hasOfferError: boolean;
};

const initialState: OfferState = {
  activeOffer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferLoading: false,
  isOfferNotFound: false,
  hasOfferError: false,
};

const offerReducer = createReducer(initialState, (builder) => {
  builder
    .addCase(fetchOfferDetailsAction.pending, (state) => {
      state.isOfferLoading = true;
      state.isOfferNotFound = false;
      state.hasOfferError = false;
      state.activeOffer = null;
      state.nearbyOffers = [];
      state.reviews = [];
    })
    .addCase(fetchOfferDetailsAction.fulfilled, (state, action) => {
      state.activeOffer = action.payload.offer;
      state.nearbyOffers = action.payload.nearbyOffers;
      state.reviews = action.payload.reviews;
      state.isOfferLoading = false;
    })
    .addCase(fetchOfferDetailsAction.rejected, (state, action) => {
      state.isOfferLoading = false;

      if (action.payload === StatusCodes.NOT_FOUND) {
        state.isOfferNotFound = true;
      } else {
        state.hasOfferError = true;
      }
    })
    .addCase(postReviewAction.fulfilled, (state, action) => {
      state.reviews.push(action.payload);
    })
    .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
      const { offerId, isFavorite } = action.payload;

      state.nearbyOffers.forEach((offer) => {
        if (offer.id === offerId) {
          offer.isFavorite = isFavorite;
        }
      });

      if (state.activeOffer && state.activeOffer.id === offerId) {
        state.activeOffer.isFavorite = isFavorite;
      }
    });
});

export default offerReducer;
