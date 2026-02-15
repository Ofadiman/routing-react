import { href, NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <nav className="flex gap-4">
        <NavLink to={href("/")}>Home</NavLink>
        <NavLink to={href("/counter")}>Counter</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
