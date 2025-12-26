import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/reduxHooks";
import { logout } from "../store/auth/loginSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    setOpen(false);
    navigate("/login", { replace: true });
  };

  if (!user) return null; // safety guard

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* LOGO */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold">
            ✓
          </div>
          <span className="text-lg font-semibold text-gray-800">
            Todo<span className="text-indigo-600">App</span>
          </span>
        </div>

        {/* USER MENU */}
        <div className="relative">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="flex items-center gap-3 px-1 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            {/* Avatar */}
            <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center font-semibold uppercase">
              {user.name.charAt(0)}
            </div>

            {/* Name */}
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-gray-700">{user.name}</p>
              <p className="text-xs text-gray-400">Logged in</p>
            </div>

            {/* Arrow */}
            <svg
              className={`w-4 h-4  transition-transform ${open ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg overflow-hidden">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition cursor-pointer"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
