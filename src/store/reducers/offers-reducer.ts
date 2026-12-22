import { createReducer } from '@reduxjs/toolkit';
import { FullOffer, Offers } from '../../types/offer';
import { Review } from '../../types/review';
import { changeCity, fillOffers } from '../action';
import { fetchOfferDetailsAction, fetchOffersAction, postReviewAction, changeFavoriteStatusAction } from '../api-actions';
import { StatusCodes } from 'http-status-codes';

type OffersState = {
  city: string;
  offers: Offers;
  isOffersLoading: boolean;
  hasError: boolean;
  activeOffer: FullOffer | null;
  nearbyOffers: Offers;
  reviews: Review[];
  isOfferLoading: boolean;
  isOfferNotFound: boolean;
  hasOfferError: boolean;
};

const initialState: OffersState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  hasError: false,
  activeOffer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferLoading: false,
  isOfferNotFound: false,
  hasOfferError: false
};

const offersReducer = createReducer(initialState, (builder) => {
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
    .addCase(fetchOfferDetailsAction.pending, (state) => {
      state.isOfferLoading = true;
      state.isOfferNotFound = false;
      state.activeOffer = null;
      state.nearbyOffers = [];
      state.reviews = [];
      state.hasOfferError = false;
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
    .addCase(changeFavoriteStatusAction.fulfilled, (state, action) => {
      const { offerId, isFavorite } = action.payload;

      [...state.offers, ...state.nearbyOffers].forEach((offer) => {
        if (offer.id === offerId) {
          offer.isFavorite = isFavorite;
        }
      });

      if (state.activeOffer && state.activeOffer.id === offerId) {
        state.activeOffer.isFavorite = isFavorite;
      }
    })
    .addCase(postReviewAction.fulfilled, (state, action) => {
      state.reviews.push(action.payload);
    });
});

export default offersReducer;
