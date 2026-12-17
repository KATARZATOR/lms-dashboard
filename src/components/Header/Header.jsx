import { Search, ChevronDown, Bell } from 'lucide-react';
import logo from '../../assets/images/logo.svg';
import './Header.css';

function Header() {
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
            <span className="header__avatar">DS</span>

            <span className="header__profile-info">
              <span className="header__name">Darrell Steward</span>
              <span className="header__position">QA Engineer</span>
            </span>

            <ChevronDown size={16} />
          </summary>

          <div className="header__dropdown-content">Signed in as Darrell Steward</div>
        </details>
      </div>
    </header>
  );
}

export default Header;
