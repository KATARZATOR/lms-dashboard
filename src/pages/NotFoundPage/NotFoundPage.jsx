import { Link } from 'react-router';
import './NotFoundPage.css';

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <h1 className="not-found-page__code">404</h1>

      <h2 className="not-found-page__title">Page not found</h2>

      <p className="not-found-page__description">The page you are looking for does not exist.</p>

      <Link to="/login" className="not-found-page__link">
        Back to login
      </Link>
    </main>
  );
}

export default NotFoundPage;
