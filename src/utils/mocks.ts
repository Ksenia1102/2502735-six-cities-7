import { AuthorizationStatus, DEFAULT_CITY, NameSpace } from '../const';
import { FullOffer, Offer } from '../types/offer';
import { Review } from '../types/review';
import { RootState } from '../store';

export function makeOffer(id = '1', isFavorite = false): Offer {
  const location = { latitude: 48.85, longitude: 2.35, zoom: 12 };

  return {
    id,
    title: `Offer ${id}`,
    type: 'room',
    price: 100,
    city: { name: DEFAULT_CITY, location },
    location,
    isFavorite,
    isPremium: true,
    rating: 4.5,
    previewImage: 'img/room.jpg',
  };
}

export function makeFullOffer(id = '1'): FullOffer {
  return {
    ...makeOffer(id),
    description: 'Description',
    bedrooms: 1,
    goods: ['Wifi'],
    host: { name: 'Host', avatarUrl: 'img/avatar.svg', isPro: true },
    images: ['img/room.jpg'],
    maxAdults: 1,
  };
}

export function makeReview(id = '1', date = '2020-05-01T00:00:00.000Z'): Review {
  return {
    id,
    date,
    user: { name: 'Author', avatarUrl: 'img/avatar.svg', isPro: false },
    comment: `Comment ${id}`,
    rating: 4,
  };
}

export function makeState(authorizationStatus = AuthorizationStatus.NoAuth): RootState {
  return {
    [NameSpace.Offers]: {
      city: DEFAULT_CITY,
      offers: [makeOffer()],
      isOffersLoading: false,
      hasError: false,
    },
    [NameSpace.Offer]: {
      activeOffer: makeFullOffer(),
      nearbyOffers: [makeOffer('2')],
      reviews: [makeReview()],
      isOfferLoading: false,
      isOfferNotFound: false,
      hasOfferError: false,
    },
    [NameSpace.User]: { authorizationStatus, userEmail: 'test@test.ru' },
    [NameSpace.Comment]: { isCommentSending: false },
    [NameSpace.Favorites]: {
      favorites: [makeOffer('1', true)],
      isFavoritesLoading: false,
      hasFavoritesError: false,
    },
  };
}
