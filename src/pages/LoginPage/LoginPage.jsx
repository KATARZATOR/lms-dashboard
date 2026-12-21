import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router';
import { useLoginMutation } from '../../api/authApi';
import { setCredentials } from '../../features/auth/authSlice';

import './LoginPage.css';
import bookIcon from '../../assets/icons/book_icon.svg';
import bottomDecoration from '../../assets/icons/bottom_decoration.svg';
import brainIcon from '../../assets/icons/brain_icon.svg';
import chartIcon from '../../assets/icons/chart_icon.svg';
import topDecoration from '../../assets/icons/top_decoration.svg';
import usersIcon from '../../assets/icons/users_icon.svg';

function LoginPage() {
  const dispatch = useDispatch();
  const accessToken = useSelector((state) => state.auth.accessToken);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const [login, { isLoading }] = useLoginMutation();

  async function handleSubmit(event) {
    event.preventDefault();
    setErrorMessage('');

    try {
      const response = await login({
        username: username.trim(),
        password,
      }).unwrap();

      const { accessToken, refreshToken, ...user } = response;

      dispatch(
        setCredentials({
          user,
          accessToken,
        })
      );
    } catch (error) {
      setErrorMessage(
        error.data?.message || 'Unable to sign in. Please try again.'
      );
    }
  }

  if (accessToken) {
    return <Navigate to="/content" replace />;
  }

  return (
    <div className="login-page">
      <section className="login-page__promo">
        <img
          src={bottomDecoration}
          alt=""
          className="login-page__bottom-decoration"
        />

        <div className="login-page__icons">
          <img src={brainIcon} alt="" />
          <img src={bookIcon} alt="" />
          <img src={chartIcon} alt="" />
          <img src={usersIcon} alt="" />
        </div>

        <h1 className="login-page__title">Innowise LMS</h1>

        <div className="login-page__slogans">
          <p>Smart Learning, Smart Development</p>
          <p>Unlock Knowledge, Embrace Success</p>
          <p>Together We Learn, Together We Grow</p>
          <p>Growth of Skills, Growth of Opportunities</p>
        </div>

        <img
          src={topDecoration}
          alt=""
          className="login-page__top-decoration"
        />
      </section>

      <section className="login-page__auth">
        <div className="login-page__auth-content">
          <h2 className="login-page__auth-title">
            Welcome to Innowise LMS
          </h2>

          <p className="login-page__auth-description">
            Sign in to your account
          </p>

          <form
            className="login-page__form"
            onSubmit={handleSubmit}
          >
            <div className="login-page__field">
              <label htmlFor="username">Username</label>

              <input
                id="username"
                name="username"
                type="text"
                placeholder="Enter username"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </div>

            <div className="login-page__field">
              <label htmlFor="password">Password</label>

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {errorMessage && (
              <p className="login-page__error" role="alert">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="login-page__submit"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;