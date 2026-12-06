import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import { AxiosInstance } from 'axios';
import type { RootState, AppDispatch } from '../store/index';

export type AppThunkConfig = {
  dispatch: AppDispatch;
  state: RootState;
  extra: AxiosInstance;
};

function useAppDispatch(): AppDispatch {
  return useDispatch<AppDispatch>();
}

const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export { useAppDispatch, useAppSelector };
