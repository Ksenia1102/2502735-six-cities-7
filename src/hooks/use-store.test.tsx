import { renderHook } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMockStore } from '../utils/mock-component';
import { makeState } from '../utils/mocks';
import { selectCity } from '../store/selectors';
import { useAppDispatch, useAppSelector } from './use-store';

describe('Hooks: useAppDispatch, useAppSelector', () => {
  const { store } = createMockStore(makeState());
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <Provider store={store}>{children}</Provider>
  );

  it('should return dispatch', () => {
    const { result } = renderHook(() => useAppDispatch(), { wrapper });

    expect(result.current).toBeInstanceOf(Function);
  });

  it('should read the state', () => {
    const { result } = renderHook(() => useAppSelector(selectCity), { wrapper });

    expect(result.current).toBe('Paris');
  });
});
