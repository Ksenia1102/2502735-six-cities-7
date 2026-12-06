import {Navigate} from 'react-router-dom';
import {AppRoute, AuthorizationStatus} from '../const';
import { useAppSelector } from '../hooks/use-store';

type PrivateRouteProps = {
  // authorizationStatus: AuthorizationStatus;
  children: JSX.Element;
}

function PrivateRoute({ children }: PrivateRouteProps): JSX.Element {
  const authorizationStatus = useAppSelector(
    (state) => state.authorizationStatus
  );

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <div>Loading...</div>;
  }

  return authorizationStatus === AuthorizationStatus.Auth
    ? children
    : <Navigate to={AppRoute.Login} />;
}

export default PrivateRoute;
