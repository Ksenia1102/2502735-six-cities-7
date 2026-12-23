import { combineReducers } from '@reduxjs/toolkit';
import { NameSpace } from '../const';
import commentReducer from './reducers/comment-reducer';
import favoritesReducer from './reducers/favorites-reducer';
import offerReducer from './reducers/offer-reducer';
import offersReducer from './reducers/offers-reducer';
import userReducer from './reducers/user-reducer';

const rootReducer = combineReducers({
  [NameSpace.Offers]: offersReducer,
  [NameSpace.Offer]: offerReducer,
  [NameSpace.User]: userReducer,
  [NameSpace.Comment]: commentReducer,
  [NameSpace.Favorites]: favoritesReducer,
});

export default rootReducer;
