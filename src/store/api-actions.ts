import { createAsyncThunk } from '@reduxjs/toolkit';
import { AxiosInstance } from 'axios';
import { AuthorizationStatus } from '../const';
import { saveToken } from '../services/token';
import { AuthData, AuthInfo } from '../types/auth';
import { FullOffer, Offers } from '../types/offer';
import { requireAuthorization, setUserEmail } from './action';
import { AppDispatch, RootState } from './index';
import { NewReviewData, Review } from '../types/review';

type ThunkConfig = {
  dispatch: AppDispatch;
  state: RootState;
  extra: AxiosInstance;
};

export const fetchOffersAction = createAsyncThunk<Offers, undefined, ThunkConfig>(
  'offers/fetchOffers',
  async (_arg, { extra: api }) => {
    const { data } = await api.get<Offers>('/offers');
    return data;
  }
);

export const fetchOfferDetailsAction = createAsyncThunk<
  {
    offer: FullOffer;
    nearbyOffers: Offers;
    reviews: Review[];
  },
  string,
  ThunkConfig
>('offer/fetchDetails', async (offerId, { extra: api }) => {
  const [offerResponse, nearbyResponse, reviewsResponse] = await Promise.all([
    api.get<FullOffer>(`/offers/${offerId}`),
    api.get<Offers>(`/offers/${offerId}/nearby`),
    api.get<Review[]>(`/comments/${offerId}`),
  ]);

  return {
    offer: offerResponse.data,
    nearbyOffers: nearbyResponse.data,
    reviews: reviewsResponse.data,
  };
});

export const postReviewAction = createAsyncThunk<
  Review,
  NewReviewData,
  ThunkConfig
>('offer/postReview', async ({ offerId, comment, rating }, { extra: api }) => {
  const { data } = await api.post<Review>(`/comments/${offerId}`, {
    comment,
    rating,
  });
  return data;
});

export const checkAuthAction = createAsyncThunk<void, undefined, ThunkConfig>(
  'user/checkAuth',
  async (_arg, { dispatch, extra: api }) => {
    try {
      const { data } = await api.get<AuthInfo>('/login');
      dispatch(requireAuthorization(AuthorizationStatus.Auth));
      dispatch(setUserEmail(data.email));
    } catch {
      dispatch(requireAuthorization(AuthorizationStatus.NoAuth));
      dispatch(setUserEmail(null));
    }
  }
);

export const loginAction = createAsyncThunk<void, AuthData, ThunkConfig>(
  'user/login',
  async ({ email, password }, { dispatch, extra: api }) => {
    const { data } = await api.post<AuthInfo>('/login', { email, password });
    saveToken(data.token);
    dispatch(setUserEmail(data.email));
    dispatch(requireAuthorization(AuthorizationStatus.Auth));
  }
);
