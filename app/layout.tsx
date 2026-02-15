import { href, NavLink, Outlet } from "react-router";

export default function Layout() {
  return (
    <div style={{ display: "flex", flexFlow: "column", gap: 20 }}>
      <nav style={{ display: "flex", gap: 20 }}>
        <NavLink to={href("/")}>Home</NavLink>
        <NavLink to={href("/counter")}>Counter</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
