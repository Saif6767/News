import React, { useState, useContext, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Sun,
  Moon,
  Home,
  Video,
  Search,
  BookOpen,
  Newspaper,
  User,
  ChevronDown,
  ChevronUp,
  Mail,
  MessageSquare,
  Settings,
  LogOut,
} from "lucide-react";
import { ThemeContext } from "./ThemeContext";


export default function Navbar() {
  const [userName, setUserName] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);
  const [userPhone, setUserPhone] = useState(null);
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  useEffect(() => {
    const storedPhone = localStorage.getItem("userPhone");
    const storedName = localStorage.getItem("userName");
    if (storedPhone) setUserPhone(storedPhone);
    if (storedName) setUserName(storedName);
  }, []);

  const getLinkClasses = (path) =>
    `flex items-center gap-2 ${currentPath === path ? "text-orange-500" : "hover:text-orange-500"
    }`;

  const handleLogout = () => {
    localStorage.removeItem("userPhone");
    setUserPhone(null);
    navigate("/signup");
  };

  return (
    <header
      className={`${darkMode ? "bg-zinc-900 text-white" : "bg-white text-black"
        } border-b border-gray-700 md:fixed md:top-0 md:left-0 md:right-0 md:z-50`}
    >
      <div className="container mx-auto px-4 py-2 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-col items-center">
          <Sun className="w-5 h-5 text-orange-500" />
          <h1 className="text-lg font-bold tracking-wide">दैनिक भास्कर</h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8 text-base font-semibold">
          <Link to="/" className={getLinkClasses("/")}>
            <Home className="w-5 h-5" /> होम
          </Link>
          <Link to="/videos" className={getLinkClasses("/videos")}>
            <Video className="w-5 h-5" /> वीडियो
          </Link>
          <Link to="/search" className={getLinkClasses("/search")}>
            <Search className="w-5 h-5" /> सर्च
          </Link>
          <Link to="/web-stories" className={getLinkClasses("/web-stories")}>
            <BookOpen className="w-5 h-5" /> वेब स्टोरीज
          </Link>
          <Link to='/e-paper' className="flex items-center gap-2 hover:text-orange-500">
            <Newspaper className="w-5 h-5" /> ई-पेपर
          </Link>

          {/* User Icon */}
          <div className="relative">
            <button
              className="flex items-center gap-1 hover:text-orange-500"
              onClick={() => setShowUserModal(!showUserModal)}
            >
              <User className="w-5 h-5" />
              {showUserModal ? (
                <ChevronUp className="w-3 h-3" />
              ) : (
                <ChevronDown className="w-3 h-3" />
              )}
            </button>

            {showUserModal && (
              <div
                className={`absolute right-0 mt-2 w-64 ${darkMode ? "bg-zinc-800 text-white" : "bg-white text-black"
                  } shadow-lg rounded-md z-50 p-4`}
              >
                {userPhone ? (
                  <>
                    {/* Logged-in User Info */}
                    <div className="flex flex-col items-start justify-center mb-3">
                      <span className="text-sm text-gray-400"></span>
                      <span className="text-base font-semibold mt-1">{userName || "सैफ़ अली ख़ान"}</span>

                      <span className="text-sm text-gray-400 mt-2"></span>
                      <span className="text-base font-semibold mt-1">{userPhone}</span>
                    </div>

                    <hr
                      className={`${darkMode ? "border-zinc-700" : "border-gray-300"
                        } mb-3`}
                    />

                    {/* Account Settings */}
                    <button
                      onClick={() => {
                        setShowUserModal(false);
                        navigate("/account-settings");
                      }}
                      className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between"
                    >
                      खाता सेटिंग्स
                      <Settings className="w-4 h-4" />
                    </button>

                    {/* Dark/Light Mode */}
                    <button
                      className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between"
                      onClick={toggleTheme}
                    >
                      {darkMode ? "लाइट मोड" : "डार्क मोड"}
                      {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>

                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between text-red-500 font-semibold"
                    >
                      लॉग आउट
                      <LogOut className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    {/* Guest User */}
                    <div className="flex items-center justify-between py-2">
                      <span>मेरी प्रोफाइल</span>
                      <Link
                        to="/signup"
                        className="text-xs px-2 py-1 bg-orange-500 text-white rounded hover:bg-orange-600"
                      >
                        Signup
                      </Link>
                    </div>

                    {/* Dark/Light Mode */}
                    <button
                      className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between mt-2"
                      onClick={toggleTheme}
                    >
                      {darkMode ? "लाइट मोड" : "डार्क मोड"}
                      {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                  </>
                )}

                {/* FAQ Section */}
                <div className="mt-3 border-t border-gray-300 dark:border-zinc-600 pt-2">
                  <Link
                    to="/faq"
                    className="text-sm font-semibold hover:text-orange-500 flex items-center justify-between w-full"
                  >
                    FAQs
                    <MessageSquare className="w-4 h-4" />
                  </Link>
                </div>

                {/* Feedback Section */}
                <div className="mt-3 border-t border-gray-300 dark:border-zinc-600 pt-2">
                  <a
                    href="mailto:feedback@example.com?subject=Website Feedback&body=Hello,%0D%0A%0D%0AI would like to share the following feedback:"
                    className="text-sm font-semibold hover:text-orange-500 flex items-center justify-between w-full"
                  >
                    फीडबैक दे
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Navigation */}
        <nav className="flex md:hidden gap-4 items-center">
          <a href="#" className="hover:text-orange-500 text-sm font-semibold">
            ई-पेपर
          </a>
          <a href="#" className="hover:text-orange-500 text-sm font-semibold">
            वेब स्टोरी
          </a>
          <Link to="/search">
            <Search className={`w-5 h-5 ${darkMode ? "text-white" : "text-black"}`} />
          </Link>
        </nav>
      </div>
    </header>
  );
}
