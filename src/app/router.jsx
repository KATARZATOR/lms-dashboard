import { Routes, Route, Navigate } from 'react-router';

import ContentPage from '../pages/ContentPage/ContentPage';
import LoginPage from '../pages/LoginPage/LoginPage';
import UsersPage from '../pages/UsersPage/UsersPage';
import NotFoundPage from '../pages/NotFoundPage/NotFoundPage';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';

function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/users" element={<UsersPage />} />
          <Route path="/content" element={<ContentPage />} />
        </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRouter;
