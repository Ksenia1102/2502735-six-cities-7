import { configureMockStore } from '@jedmao/redux-mock-store';
import { Action } from '@reduxjs/toolkit';
import MockAdapter from 'axios-mock-adapter';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import thunk, { ThunkDispatch } from 'redux-thunk';
import { createAPI } from '../services/api';
import { RootState } from '../store';

type AppThunkDispatch = ThunkDispatch<RootState, ReturnType<typeof createAPI>, Action>;

export function createMockStore(state: RootState) {
  const api = createAPI();
  const mockAPI = new MockAdapter(api);
  const createStore = configureMockStore<RootState, Action<string>, AppThunkDispatch>([
    thunk.withExtraArgument(api),
  ]);
  const store = createStore(state);

  return { store, mockAPI };
}

export function wrapWithProviders(component: JSX.Element, state: RootState, path = '/') {
  const { store, mockAPI } = createMockStore(state);

  const wrappedComponent = (
    <Provider store={store}>
      <MemoryRouter initialEntries={[path]}>{component}</MemoryRouter>
    </Provider>
  );

  return { wrappedComponent, store, mockAPI };
}
