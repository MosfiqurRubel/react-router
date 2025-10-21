import { NavLink, useNavigate } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full flex justify-between items-center py-2 px-4">
      <img
        src={logo}
        alt="Mosfiqur Rahman"
        className="w-full max-w-25 object-contain"
      />
      <ul className="flex items-center gap-5 py-3 px-7 rounded-4xl shadow">
        <li className="link">
          <NavLink to="/">Home</NavLink>
        </li>
        <li className="link">
          <NavLink to="/products">Products</NavLink>
        </li>
        <li className="link">
          <NavLink to="/about">About</NavLink>
        </li>
        <li className="link">
          <NavLink to="/contact">Contact</NavLink>
        </li>
        <li className="link">
          <NavLink to="/jobs">Jobs</NavLink>
        </li>
      </ul>
      <button
        onClick={() => navigate("/contact", { replace: true })}
        className="bg-sky-500 text-white text-base py-3 px-6 border-none outline-none cursor-pointer rounded-4xl"
      >
        Get Started
      </button>
    </div>
  );
};

export default Navbar;
