import {Outlet, NavLink} from 'react-router';

function MainLayout() {
    return<div>
        <header>Dashboard</header>
        <aside>
            <nav>
                <NavLink to="/users">Users</NavLink>
                <NavLink to="/content">Content</NavLink>
            </nav>
        </aside>
        <main>
            <Outlet />
        </main>
    </div>
}

export default MainLayout;