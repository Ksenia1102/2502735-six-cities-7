import { createSelector } from '@reduxjs/toolkit';
import { FullOffer, Offers } from '../types/offer';
import { Review } from '../types/review';
import sortOffers from '../utils/sort-offers';
import { RootState } from './index';
import { AuthorizationStatus, MAX_REVIEWS_COUNT, NameSpace, SortType } from '../const';

export const selectCity = (state: RootState): string =>
  state[NameSpace.Offers].city;
export const selectOffers = (state: RootState): Offers =>
  state[NameSpace.Offers].offers;
export const selectIsOffersLoading = (state: RootState): boolean =>
  state[NameSpace.Offers].isOffersLoading;
export const selectHasError = (state: RootState): boolean =>
  state[NameSpace.Offers].hasError;

export const selectActiveOffer = (state: RootState): FullOffer | null =>
  state[NameSpace.Offer].activeOffer;
export const selectNearbyOffers = (state: RootState): Offers =>
  state[NameSpace.Offer].nearbyOffers;
export const selectReviews = (state: RootState): Review[] =>
  state[NameSpace.Offer].reviews;
export const selectIsOfferLoading = (state: RootState): boolean =>
  state[NameSpace.Offer].isOfferLoading;
export const selectIsOfferNotFound = (state: RootState): boolean =>
  state[NameSpace.Offer].isOfferNotFound;
export const selectHasOfferError = (state: RootState): boolean =>
  state[NameSpace.Offer].hasOfferError;

export const selectAuthorizationStatus = (
  state: RootState
): AuthorizationStatus => state[NameSpace.User].authorizationStatus;
export const selectUserEmail = (state: RootState): string | null =>
  state[NameSpace.User].userEmail;

export const selectIsCommentSending = (state: RootState): boolean =>
  state[NameSpace.Comment].isCommentSending;

export const selectCityOffers = createSelector(
  [selectOffers, selectCity],
  (offers: Offers, city: string): Offers =>
    offers.filter((offer) => offer.city.name === city)
);

export const makeSelectSortedCityOffers = () =>
  createSelector(
    [selectCityOffers, (_state: RootState, sortType: SortType) => sortType],
    (cityOffers: Offers, sortType: SortType): Offers =>
      sortOffers(cityOffers, sortType)
  );

export const selectFavorites = (state: RootState): Offers =>
  state[NameSpace.Favorites].favorites;

export const selectIsFavoritesLoading = (state: RootState): boolean =>
  state[NameSpace.Favorites].isFavoritesLoading;

export const selectHasFavoritesError = (state: RootState): boolean =>
  state[NameSpace.Favorites].hasFavoritesError;

export const selectLatestReviews = createSelector(
  [selectReviews],
  (reviews: Review[]): Review[] =>
    [...reviews]
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, MAX_REVIEWS_COUNT)
);
