import { NavLink, useLocation } from "react-router-dom";
import { navLinks } from "./../../constants/constants";

const TopNavigation = () => {
  const location = useLocation();

  return (
    <div className="navLinks flex gap-6">
      {navLinks.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          className={`text-white font-montserrat-medium hover:text-gray-400 transition-colors duration-200 ${
            location.pathname === link.path ? "underline" : ""
          }`}
        >
          {link.name}
        </NavLink>
      ))}
    </div>
  );
};

export default TopNavigation;
