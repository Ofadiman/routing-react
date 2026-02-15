import { href, NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div className="flex flex-col gap-4 p-4">
      <nav className="flex justify-center gap-4 rounded-md bg-gray-100 p-2">
        <NavLink to={href("/")}>Home</NavLink>
        <NavLink to={href("/counter")}>Counter</NavLink>
        <NavLink to={href("/users")}>Users</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
