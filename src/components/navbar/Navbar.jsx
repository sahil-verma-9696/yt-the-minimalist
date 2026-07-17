import React from "react";
import Button from "../button/Button";
import useAppStore from "../../hooks/useAppStore";
import useGoogleSign from "../../hooks/useGoogleSign";
import Text from "../text/Text";
import APP from "../../constants/app-constants";
import { useStyle } from "./styles";
import { Link } from "react-router";
import { LogOut, Settings, CheckCircle } from "lucide-react";

export default function Navbar() {
  const { isUserAuthenticated, profile, profileError, profileLoading } =
    useAppStore();
  const { signIn, logout } = useGoogleSign();
  const { classes } = useStyle();

  const [menuOpen, setMenuOpen] = React.useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
  }

  function handleSignin() {
    signIn();
  }

  function toggleMenu() {
    setMenuOpen((prev) => !prev);
  }

  // ✅ Close menu when clicked outside
  React.useEffect(() => {
    function handleClickOutside(e) {
      if (!e.target.closest(".profile-menu")) setMenuOpen(false);
    }
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div title="Navbar" className={classes.navbar()}>
      <Link to={"/"}>
        <Text className={classes.textLogo()} as="h1">
          {APP.NAME}
        </Text>
      </Link>

      <input
        className="py-2 px-0 placeholder:text-slate-500 dark:placeholder:text-violet-400 dark:border-violet-500 border-b outline-0 focus:border-b-2 w-120 dark:text-white"
        type="text"
        placeholder="Search on YouTube via Minimalist"
      />

      {/* ✅ Logged-in user */}
      {isUserAuthenticated && profile && (
        <div className="relative profile-menu">
          {/* Avatar Button */}
          <img
            src={profile.picture}
            alt={profile.name}
            className="w-10 h-10 rounded-full cursor-pointer border border-gray-300 hover:opacity-90"
            onClick={toggleMenu}
          />

          {/* Dropdown */}
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white shadow-xl rounded-xl border border-gray-100 z-50">
              {/* Header */}
              <div className="flex items-center gap-4 px-4 py-3 border-b">
                <img
                  src={profile.picture}
                  alt="Profile"
                  className="w-12 h-12 rounded-full border"
                />
                <div>
                  <p className="font-semibold text-gray-800 flex items-center gap-1">
                    {profile.name}
                    {profile.verified_email && (
                      <CheckCircle className="text-blue-500 w-4 h-4" />
                    )}
                  </p>
                  <p className="text-sm text-gray-600">{profile.email}</p>
                </div>
              </div>

              {/* Body */}
              <div className="p-3 text-sm text-gray-700">
                <div className="flex justify-between items-center py-2 px-3 hover:bg-gray-100 rounded-lg cursor-pointer">
                  <span>Full Name</span>
                  <span className="font-medium">{profile.name}</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 hover:bg-gray-100 rounded-lg cursor-pointer">
                  <span>Verified</span>
                  <span
                    className={`font-medium ${
                      profile.verified_email ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {profile.verified_email ? "Yes ✅" : "No ❌"}
                  </span>
                </div>

                <button
                  className="flex items-center gap-2 w-full py-2 px-3 mt-2 hover:bg-gray-100 rounded-lg text-gray-700"
                  onClick={() => alert("Settings Clicked")}
                >
                  <Settings className="w-4 h-4 text-gray-600" />
                  Settings
                </button>
              </div>

              {/* Footer */}
              <div className="border-t">
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 w-full px-4 py-3 text-sm text-red-600 hover:bg-red-50 rounded-b-xl"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ✅ If not logged in */}
      {!isUserAuthenticated && (
        <Button className={classes.loginBtn()} onClick={handleSignin}>
          Continue With Google
        </Button>
      )}
    </div>
  );
}
