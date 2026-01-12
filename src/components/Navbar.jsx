import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaTrophy, FaMoon, FaSun, FaBars, FaTimes, FaUser, FaSignOutAlt, FaCog } from "react-icons/fa";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import toast from "react-hot-toast";

const links = [
  { to: "/", label: "Home" },
  { to: "/all-contests", label: "Contests" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/faq", label: "FAQ" },
  { to: "/about", label: "About" },
];

const Navbar = () => {
  const { user, logoutUser, userRole } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logoutUser();
      toast.success("Logged out successfully");
      setMobileMenuOpen(false);
    } catch (error) {
      toast.error(error.message || "Logout failed");
    }
  };

  const getDashboardRoute = () => {
    if (userRole === "admin") return "/dashboard/admin/users";
    if (userRole === "creator") return "/dashboard/creator/add-contest";
    return "/dashboard/user/participated";
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-base-100 dark:bg-base-100 border-b border-base-300 dark:border-base-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition"
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-linear-to-br from-primary to-secondary text-white shadow-md">
              <FaTrophy size={18} />
            </span>
            <span className="hidden sm:inline text-primary dark:text-primary">
              ContestHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `font-medium text-sm transition ${
                    isActive
                      ? "text-primary border-b-2 border-primary pb-1"
                      : "text-base-content hover:text-primary"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="btn btn-ghost btn-sm btn-circle hover:bg-primary/10"
              aria-label="Toggle theme"
              title={theme === "light" ? "Dark mode" : "Light mode"}
            >
              {theme === "light" ? <FaMoon size={16} /> : <FaSun size={16} />}
            </button>

            {/* User Menu / Auth Buttons */}
            {user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar ring-2 ring-primary ring-offset-1 hover:ring-offset-2 transition"
                >
                  <div className="w-9 rounded-full overflow-hidden bg-base-200">
                    <img
                      src={user.photoURL || "https://via.placeholder.com/40"}
                      alt={user.displayName || "User"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content z-10 menu p-2 shadow bg-base-100 dark:bg-base-200 rounded-box w-64 border border-base-300"
                >
                  <li className="menu-title px-2 py-3 border-b border-base-300">
                    <div>
                      <p className="font-bold text-base-content">{user.displayName || "User"}</p>
                      <p className="text-xs text-base-content/70">{user.email}</p>
                    </div>
                  </li>
                  <li>
                    <Link to={getDashboardRoute()} onClick={closeMobileMenu} className="gap-2">
                      <FaCog size={16} />
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link to="/dashboard/user/profile" onClick={closeMobileMenu} className="gap-2">
                      <FaUser size={16} />
                      My Profile
                    </Link>
                  </li>
                  <li>
                    <button onClick={handleLogout} className="gap-2">
                      <FaSignOutAlt size={16} />
                      Logout
                    </button>
                  </li>
                </ul> 
              </div>
            ) : (
              <div className="flex gap-2">
                <Link
                  to="/login"
                  className="btn btn-ghost btn-sm hidden sm:inline-flex"
                >
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary btn-sm text-white">
                  Join
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="btn btn-ghost btn-circle lg:hidden"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-base-300 py-4 animate-slideUp">
            <nav className="flex flex-col gap-2">
              {links.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `px-4 py-2 rounded-lg font-medium text-sm transition ${
                      isActive
                        ? "bg-primary text-white"
                        : "text-base-content hover:bg-base-200"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              {!user && (
                <>
                  <div className="divider my-2"></div>
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="btn btn-ghost btn-sm"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={closeMobileMenu}
                    className="btn btn-primary btn-sm text-white"
                  >
                    Register
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
