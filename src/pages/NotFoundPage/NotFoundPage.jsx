import { Link } from 'react-router';

function NotFoundPage() {
  return <div>
    <h1>404</h1>
    <p>Page Not Found</p>
    <Link to="/login">Login</Link>
  </div>;
}

export default NotFoundPage;