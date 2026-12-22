import { FormEvent, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AppRoute, AuthorizationStatus, CITIES } from '../../const';
import { useAppDispatch, useAppSelector } from '../../hooks/use-store';
import { loginAction } from '../../store/api-actions';
import { changeCity } from '../../store/action';
import Header from '../../components/header/header';
import { selectAuthorizationStatus } from '../../store/selectors';

function Login(): JSX.Element {
  const dispatch = useAppDispatch();
  const authorizationStatus = useAppSelector(selectAuthorizationStatus);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [randomCity] = useState(() => CITIES[Math.floor(Math.random() * CITIES.length)]);

  const submitForm = async () => {
    setErrorMessage(null);

    const hasLetter = /[a-zA-Z]/.test(password);
    const hasDigit = /\d/.test(password);

    if (!hasLetter || !hasDigit) {
      setErrorMessage('Пароль должен содержать минимум одну букву и одну цифру.');
      return;
    }

    try {
      await dispatch(loginAction({ email, password })).unwrap();
    } catch {
      setErrorMessage('Не удалось войти. Проверьте email и пароль.');
    }
  };

  const handleSubmit = (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    void submitForm();
  };

  const handleCityClick = () => {
    dispatch(changeCity(randomCity));
  };

  if (authorizationStatus === AuthorizationStatus.Auth) {
    return <Navigate to={AppRoute.Home} />;
  }

  return (
    <div className="page page--gray page--login">
      <Header hasNavigation={false} />

      <main className="page__main page__main--login">
        <div className="page__login-container container">
          <section className="login">
            <h1 className="login__title">Sign in</h1>
            <form
              className="login__form form"
              action="#"
              method="post"
              onSubmit={handleSubmit}
            >
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">E-mail</label>
                <input
                  className="login__input form__input"
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={email}
                  onChange={(evt) => setEmail(evt.target.value)}
                  required
                />
              </div>
              <div className="login__input-wrapper form__input-wrapper">
                <label className="visually-hidden">Password</label>
                <input
                  className="login__input form__input"
                  type="password"
                  name="password"
                  placeholder="Password"
                  value={password}
                  onChange={(evt) => setPassword(evt.target.value)}
                  required
                />
              </div>
              {errorMessage && <p>{errorMessage}</p>}
              <button
                className="login__submit form__submit button"
                type="submit"
              >
                Sign in
              </button>
            </form>
          </section>
          <section className="locations locations--login locations--current">
            <div className="locations__item">
              <Link className="locations__item-link" to={AppRoute.Home} onClick={handleCityClick}>
                <span>{randomCity}</span>
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

export default Login;
