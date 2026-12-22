import { combineReducers } from '@reduxjs/toolkit';
import commentReducer from './reducers/comment-reducer';
import offersReducer from './reducers/offers-reducer';
import userReducer from './reducers/user-reducer';
import favoritesReducer from './reducers/favorites-reducer';

const rootReducer = combineReducers({
  offers: offersReducer,
  user: userReducer,
  comment: commentReducer,
  favorites: favoritesReducer
});

export default rootReducer;
