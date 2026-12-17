import { Outlet } from 'react-router';
import Header from '../components/Header/Header';
import Sidebar from '../components/Sidebar/Sidebar';
import './MainLayout.css';

function MainLayout() {
  return (
    <div className="main-layout">
      <Header />

      <div className="main-layout__body">
        <Sidebar />

        <main className="main-layout__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
