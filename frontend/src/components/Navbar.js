import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const stored = localStorage.getItem("user");
  const user = stored ? JSON.parse(stored) : null;
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navLinkClass =
    "text-sm font-medium text-sky-100/90 hover:text-white px-3 py-2 rounded-md hover:bg-sky-900/60";

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "A";

  return (
    <nav className="bg-gradient-to-r from-sky-800 to-cyan-700 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* LEFT: Logo + main nav */}
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-sky-600 flex items-center justify-center shadow-sm">
                <span className="text-lg font-bold">A</span>
              </div>
              <span className="text-xl font-semibold tracking-tight">
                Aksith
              </span>
            </Link>

            <div className="hidden sm:flex items-center gap-1">
              <Link to="/" className={navLinkClass}>
                Home
              </Link>
              <Link to="/my-ads" className={navLinkClass}>
                My Ads
              </Link>
              {user && user.role === "admin" && (
                <Link to="/admin" className={navLinkClass}>
                  Admin
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT: actions */}
          <div className="flex items-center gap-3">
            <Link
              to="/new-listing"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-md bg-amber-400 text-sky-950 text-sm font-semibold shadow-md hover:bg-amber-300"
            >
              POST YOUR AD
            </Link>

            {user ? (
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-sky-600/90 flex items-center justify-center text-sm font-semibold shadow">
                  {userInitial}
                </div>
                <span className="text-sm text-sky-50 hidden sm:inline">
                  Hi, <span className="font-semibold">{user.name}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="text-xs sm:text-sm font-medium px-3 py-1.5 rounded-md bg-sky-50 text-sky-900 hover:bg-white"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-sky-600 flex items-center justify-center shadow">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-sky-50"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 7.5a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 19.5a7.5 7.5 0 1115 0v.75H4.5v-.75z"
                    />
                  </svg>
                </div>
                <Link to="/login" className={navLinkClass}>
                  Login
                </Link>
                <Link to="/register" className={navLinkClass}>
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;