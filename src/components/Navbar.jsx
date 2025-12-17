import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Navbar() {
  const { user, logout } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 z-50 w-full bg-transparent">
      <div className="mx-auto max-w-7xl px-6 mt-5">
        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ0ROyuO0IIdVCFVUdEPpNbeEHrVWKDxS9qw&s"
              alt="Logo"
              className="h-8 w-8 object-contain"
            />
            <span className="text-lg font-semibold text-white">BusinessAI</span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-lg font-medium text-white">
            <Link to="/">Home</Link>
            <Link to="#">Profile</Link>
            <Link to="#">About</Link>
          </nav>

          {/* User Section */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-xl bg-[#6a994e] px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition"
              >
                {user.name} ▼
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-40 rounded-lg bg-white shadow-lg">
                  <button
                    onClick={() => { logout(); setDropdownOpen(false); }}
                    className="w-full px-4 py-2 text-left text-gray-800 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="rounded-xl bg-[#6a994e] px-7 py-3 text-sm font-medium text-white hover:bg-green-700 transition"
            >
              Login
            </Link>
          )}

        </div>
      </div>
    </header>
  );
}

export default Navbar;
