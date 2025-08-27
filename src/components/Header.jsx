import { Outlet, NavLink } from "react-router-dom";
import "./Header.css";
const Header = () => {
  return (
    <div className="text-center justify-center items-center m-10 p-5">
      <nav className="flex justify-between gap-10 p-5 px-10 border-2 border-gray-300 shadow-xl rounded-xl">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-bold" : "text-black"
          }
        >
          Main
        </NavLink>
        <NavLink
          to="/home"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-bold" : "text-black"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/posts"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-bold" : "text-black"
          }
        >
          Posts
        </NavLink>

        <NavLink
          to="/contact"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-bold" : "text-black"
          }
        >
          Contact
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive ? "text-green-600 font-bold" : "text-black"
          }
        >
          Users
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
};

export default Header;
