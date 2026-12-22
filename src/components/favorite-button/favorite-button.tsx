import { useNavigate } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { changeFavoriteStatusAction } from '../../store/api-actions';
import { selectAuthorizationStatus } from '../../store/selectors';

type FavoriteButtonProps = {
  offerId: string;
  isFavorite: boolean;
  block: 'place-card' | 'offer';
  width: number;
  height: number;
};

function FavoriteButton({ offerId, isFavorite, block, width, height }: FavoriteButtonProps): JSX.Element {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const isActive = isFavorite && authorizationStatus === AuthorizationStatus.Auth;

  let className = `${block}__bookmark-button button`;

  if (isActive) {
    className += ` ${block}__bookmark-button--active`;
  }

  const handleButtonClick = () => {
    if (authorizationStatus !== AuthorizationStatus.Auth) {
      navigate(AppRoute.Login);
      return;
    }

    void dispatch(changeFavoriteStatusAction({ offerId, isFavorite: !isFavorite }));
  };

  return (
    <button className={className} type="button" onClick={handleButtonClick}>
      <svg className={`${block}__bookmark-icon`} width={width} height={height}>
        <use xlinkHref="#icon-bookmark"></use>
      </svg>
      <span className="visually-hidden">To bookmarks</span>
    </button>
  );
}

export default FavoriteButton;
