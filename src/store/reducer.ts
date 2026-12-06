import { createReducer } from '@reduxjs/toolkit';
import { AuthorizationStatus } from '../const';
import { FullOffer, Offers } from '../types/offer';
import { Review } from '../types/review';
import { changeCity, fillOffers, requireAuthorization, setUserEmail } from './action';
import { checkAuthAction, fetchOfferDetailsAction, fetchOffersAction, loginAction, postReviewAction } from './api-actions';

type InitialState = {
  city: string;
  offers: Offers;
  isOffersLoading: boolean;
  hasError: boolean;
  authorizationStatus: AuthorizationStatus;
  userEmail: string | null;
  activeOffer: FullOffer | null;
  nearbyOffers: Offers;
  reviews: Review[];
  isOfferLoading: boolean;
  isOfferNotFound: boolean;
  isCommentSending: boolean;
};

const initialState: InitialState = {
  city: 'Paris',
  offers: [],
  isOffersLoading: false,
  hasError: false,
  authorizationStatus: AuthorizationStatus.Unknown,
  userEmail: null,
  activeOffer: null,
  nearbyOffers: [],
  reviews: [],
  isOfferLoading: false,
  isOfferNotFound: false,
  isCommentSending: false,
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
    })
    .addCase(checkAuthAction.fulfilled, () => {})
    .addCase(loginAction.fulfilled, () => {})
    .addCase(fetchOfferDetailsAction.pending, (state) => {
      state.isOfferLoading = true;
      state.isOfferNotFound = false;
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
    .addCase(fetchOfferDetailsAction.rejected, (state) => {
      state.isOfferLoading = false;
      state.isOfferNotFound = true;
    })
    .addCase(postReviewAction.pending, (state) => {
      state.isCommentSending = true;
    })
    .addCase(postReviewAction.fulfilled, (state, action) => {
      state.reviews.push(action.payload);
      state.isCommentSending = false;
    })
    .addCase(postReviewAction.rejected, (state) => {
      state.isCommentSending = false;
    });
});

export { initialState };
export default reducer;
