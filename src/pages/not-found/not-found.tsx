import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

function NotFound(): JSX.Element {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <Link to={AppRoute.Home}>Вернуться на главную</Link>
    </div>
  );
}

export default NotFound;
