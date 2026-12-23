/**
 * Константа для настройки приложения.
 * Содержит параметр, обозначающее количество предложений аренды.
 */
export const Setting = {
  OffersCount: 312
};

/**
 * Перечесление для хранения маршрутов.
 * Содержит параметры, обозначающие пути в приложении.
 */
export enum AppRoute {
  Home = '/',
  Login = '/login',
  Favorites = '/favorites',
  Offer = '/offer/:id',
  NotFound = '*'
}

export enum APIRoute {
  Offers = '/offers',
  Favorite = '/favorite',
  Comments = '/comments',
  Login = '/login',
  Logout = '/logout',
}

/**
 * Перечесление для авторизации пользователя.
 * Содержит параметры, обозначающие статусы авторизации.
 */
export enum AuthorizationStatus {
  Auth = 'AUTH',
  NoAuth = 'NO_AUTH',
  Unknown = 'UNKNOWN',
}

export enum NameSpace {
  Offers = 'offers',
  Offer = 'offer',
  User = 'user',
  Comment = 'comment',
  Favorites = 'favorites',
}

export enum SortType {
  Popular = 'Popular',
  PriceLowToHigh = 'Price: low to high',
  PriceHighToLow = 'Price: high to low',
  TopRated = 'Top rated first',
}

export enum FavoriteStatusCode {
  Remove = 0,
  Add = 1,
}

/**
 * Перечесление для метки на карте.
 * Содержит параметры, обозначающие статусы активности метки.
 */
export enum Pin {
  Default = 'img/pin.svg',
  Active = 'img/pin-active.svg',
}

/**
 * Перечесление городов.
 * Содержит параметры, обозначающие наименование городов.
 */
export const CITIES = [
  'Paris',
  'Cologne',
  'Brussels',
  'Amsterdam',
  'Hamburg',
  'Dusseldorf',
] as const;

export const DEFAULT_CITY = CITIES[0];

export const MAX_RATING = 5;
export const MAX_IMAGES_COUNT = 6;
export const MAX_REVIEWS_COUNT = 10;
export const MAX_NEARBY_COUNT = 3;
export const MIN_COMMENT_LENGTH = 50;
export const MAX_COMMENT_LENGTH = 300;
