import { useState } from 'react';
import { NavLink } from 'react-router';
import {
  ChevronRight,
  UserRound,
  Network,
  List,
  ClipboardList,
  CalendarDays,
  Settings,
  CircleHelp,
  Globe,
} from 'lucide-react';
import './Sidebar.css';

function Sidebar() {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside className={`sidebar ${expanded ? 'sidebar--expanded' : ''}`}>
      <button
        type="button"
        className="sidebar__collapse"
        onClick={() => setExpanded(!expanded)}
        aria-label="Toggle sidebar"
        aria-expanded={expanded}
      >
        <ChevronRight size={16} />
      </button>

      <nav className="sidebar__main" aria-label="Main navigation">
        <button
          type="button"
          className="sidebar__item"
          title="Profile — coming soon"
          aria-label="Profile"
          disabled
        >
          <UserRound size={22} />
          <span>Profile</span>
        </button>

        <NavLink to="/content" className="sidebar__item" title="Content" aria-label="Content">
          <Network size={22} />
          <span>Content</span>
        </NavLink>

        <NavLink to="/users" className="sidebar__item" title="Users" aria-label="Users">
          <List size={22} />
          <span>Users</span>
        </NavLink>

        <button
          type="button"
          className="sidebar__item"
          title="Assignments — coming soon"
          aria-label="Assignments"
          disabled
        >
          <ClipboardList size={22} />
          <span>Assignments</span>
        </button>

        <button
          type="button"
          className="sidebar__item"
          title="Calendar — coming soon"
          aria-label="Calendar"
          disabled
        >
          <CalendarDays size={22} />
          <span>Calendar</span>
        </button>

        <button
          type="button"
          className="sidebar__item"
          title="Settings — coming soon"
          aria-label="Settings"
          disabled
        >
          <Settings size={22} />
          <span>Settings</span>
        </button>
      </nav>

      <div className="sidebar__bottom">
        <button
          type="button"
          className="sidebar__item sidebar__item--small"
          title="Help — coming soon"
          aria-label="Help"
          disabled
        >
          <CircleHelp size={20} />
          <span>Help</span>
        </button>

        <button
          type="button"
          className="sidebar__item sidebar__item--small"
          title="Language — coming soon"
          aria-label="Language"
          disabled
        >
          <Globe size={20} />
          <span>Language</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
