import { NavLink, Outlet } from 'react-router';

export default function Dashboard() {
  return (
    <>
      <header className="navbar bg-base-200 px-4">
        <div className="flex-1 flex items-center">
          <span className="text-3xl font-bold">News Reader</span>
          <nav className="ml-6">
            <NavLink to="/" className="btn btn-ghost btn-sm text-lg">Headlines</NavLink>
            <NavLink to="/topics" className="btn btn-ghost btn-sm text-lg">Topics</NavLink>
          </nav>
        </div>
      </header>
      <Outlet />
    </>
  );
}