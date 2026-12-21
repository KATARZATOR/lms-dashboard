import { Search, ChevronDown, Bell } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../features/auth/authSlice';
import logo from '../../assets/images/logo.svg';
import './Header.css';
import { baseApi } from '../../api/baseApi';

function Header() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Guest';

  const initials = user ? `${user.firstName[0]}${user.lastName[0]}` : 'G';

  function handleLogout() {
    dispatch(logout());
    dispatch(baseApi.util.resetApiState());
  }

  return (
    <header className="header">
      <div className="header__brand">
        <img src={logo} alt="Innowise" className="header__logo" />
      </div>

      <div className="header__right">
        <div className="header__search">
          <Search size={20} strokeWidth={1.75} />
          <input type="search" placeholder="Search" aria-label="Search" />
        </div>

        <div className="header__language-wrapper">
          <select className="header__language" aria-label="Language">
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </select>
          <ChevronDown size={14} />
        </div>

        <details className="header__dropdown">
          <summary className="header__notifications" aria-label="Notifications">
            <Bell size={20} />
          </summary>

          <div className="header__dropdown-content">No new notifications</div>
        </details>

        <details className="header__dropdown">
          <summary className="header__profile">
            {user?.image ? (
              <img src={user.image} alt="" className="header__avatar" />
            ) : (
              <span className="header__avatar">{initials}</span>
            )}

            <span className="header__profile-info">
              <span className="header__name">{fullName}</span>

              <span className="header__position">
                {user ? user.company?.title || 'Employee' : 'Not signed in'}
              </span>
            </span>

            <ChevronDown size={16} />
          </summary>

          <div className="header__dropdown-content">
            {user ? (
              <button type="button" className="header__logout" onClick={handleLogout}>
                Sign out
              </button>
            ) : (
              <span>You are not signed in</span>
            )}
          </div>
        </details>
      </div>
    </header>
  );
}

export default Header;
