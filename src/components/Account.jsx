// Account.jsx
import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Sun,
  Pencil,
  Wallet,
  History,
  Lock,
  LogOut,
  ChevronRight,
  Settings,
  Moon,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  Mail
} from "lucide-react";
import { ThemeContext } from "./ThemeContext";
import MessageModal from "./MessageModal";
import { useLocation } from "react-router-dom";

const customColors = {
  "db-black": "#121212",
  "db-gray": "#282828",
  "db-text": "#e0e0e0",
  "db-yellow": "#ffc107",
};

const Account = () => {
  const location = useLocation();
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [showModal, setShowModal] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const userInfo = {
    name: location.state?.name || "सैफ़ अली ख़ान",
    phone: location.state?.phone || "+91 9670345907",
  };

  const handleAction = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  // const handleEdit = () =>
  //   handleAction("प्रोफ़ाइल एडिट सेक्शन जल्द ही आ रहा है!");

  const bgClass = darkMode ? "bg-db-black text-db-text" : "bg-gray-50 text-gray-900";
  const textColor = darkMode ? "text-db-text" : "text-gray-800";

  const menuItems = [
    {
      title: "सदस्यता विवरण (Membership)",
      icon: Wallet,
      message: "आपका सदस्यता विवरण जल्द ही प्रदर्शित होगा।",
    },
    {
      title: "ऑर्डर हिस्ट्री (Order History)",
      icon: History,
      message: "आपके पिछले ऑर्डर का इतिहास यहां है।",
    },
    {
      title: "सुरक्षा और गोपनीयता (Security)",
      icon: Lock,
      message: "आपकी सुरक्षा सेटिंग्स लोड हो रही हैं।",
    },
  ];

  const getLinkClasses = (path) =>
    `hover:text-orange-500 ${window.location.pathname === path ? "text-orange-500" : ""
    }`;

  return (
    <div
      className={`min-h-screen ${bgClass} font-sans flex flex-col items-center py-0 px-4 sm:px-6 lg:px-8`}
      style={{ backgroundColor: darkMode ? customColors["db-black"] : "#f0f0f0" }}
    >
      <MessageModal
        isOpen={showModal}
        message={modalMessage}
        onClose={() => setShowModal(false)}
        darkMode={darkMode}
      />

      {/* Header */}
      {/* Header */}
      <header
        className={`w-full flex flex-col md:flex-row items-center justify-between p-4 border-b ${darkMode ? "border-gray-700" : "border-gray-200"
          } sticky top-0 z-50`}
        style={{ backgroundColor: darkMode ? customColors["db-black"] : "#f0f0f0" }}
      >
        <div className="w-full max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-2 md:mb-0">
            <Sun className="w-5 h-5 text-orange-500" />
            <h1 className={`text-lg font-bold tracking-wide ${textColor}`}>
              दैनिक भास्कर
            </h1>
          </div>

          {/* Navigation + User */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-orange-500">
              ई-पेपर
            </a>

            {/* User Dropdown */}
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
                  {/* User Info */}
                  <div className="flex flex-col items-start justify-center mb-3">
                    <span className="text-sm text-gray-400"></span>
                    <span className="text-base font-semibold mt-1">{userInfo.name}</span>

                    <span className="text-sm text-gray-400 mt-2"></span>
                    <span className="text-base font-semibold mt-1">{userInfo.phone}</span>
                  </div>
                  <hr
                    className={`${darkMode ? "border-zinc-700" : "border-gray-300"} mb-3`}
                  />

                  {/* Account Settings */}
                  <button
                    onClick={() =>
                      handleAction("आपका खाता सेटिंग्स सेक्शन जल्द ही आ रहा है!")
                    }
                    className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between"
                  >
                    खाता सेटिंग्स
                    <Settings className="w-4 h-4" />
                  </button>

                  {/* Dark/Light Mode */}
                  <button
                    onClick={toggleTheme}
                    className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between mt-2"
                  >
                    {darkMode ? "लाइट मोड" : "डार्क मोड"}
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                  </button>

                  {/* Log Out */}
                  <button
                    onClick={() => handleAction("आप सफलतापूर्वक लॉग आउट हो गए हैं!")}
                    className="w-full text-left py-2 hover:bg-gray-200 dark:hover:bg-zinc-700 rounded flex items-center justify-between text-red-500 font-semibold mt-2"
                  >
                    लॉग आउट
                    <LogOut className="w-4 h-4" />
                  </button>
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
          </div>
        </div>
      </header>


      {/* Main Content */}
      <main className="w-full max-w-screen-xl py-8">
        {/* Profile Section */}
        <section className="flex flex-col items-center mb-10 p-6">
          <div
            className="w-24 h-24 rounded-full bg-gray-500 flex items-center justify-center mb-4 border-4"
            style={{ borderColor: customColors["db-yellow"] }}
          >
            <User className="text-white text-4xl w-10 h-10" />
          </div>
          <p className={`text-xl font-semibold mb-1 ${textColor}`}>{userInfo.name}</p>
          <p className="text-base text-gray-400 mb-4">{userInfo.phone}</p>
          <Link
            to="/profile-edit"
            className={`flex items-center space-x-2 text-sm py-1.5 px-4 rounded-full border text-db-yellow hover:bg-db-yellow/20 transition duration-150 font-medium`}
            style={{
              borderColor: customColors["db-yellow"],
              color: customColors["db-yellow"],
            }}
          >
            <Pencil className="w-4 h-4" />
            <span>एडिट करें</span>
          </Link>
        </section>

        {/* Menu Section */}
        <section className="mt-8 space-y-3 px-4 sm:px-6 md:px-0 max-w-md mx-auto">
          <h2 className={`text-xl font-semibold mb-4 ${textColor}`}>अकाउंट सेटिंग्स</h2>
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                onClick={() => handleAction(item.message)}
                className={`flex justify-between items-center p-4 rounded-xl cursor-pointer shadow-sm transition hover:scale-[1.01]`}
                style={{ backgroundColor: darkMode ? customColors["db-gray"] : "#ffffff" }}
              >
                <div className="flex items-center space-x-4">
                  <Icon className="w-6 h-6 text-orange-500" />
                  <span className={`text-lg font-medium ${textColor}`}>{item.title}</span>
                </div>
                <ChevronRight
                  className={`w-5 h-5 ${darkMode ? "text-gray-400" : "text-gray-500"}`}
                />
              </div>
            );
          })}
        </section>
      </main>

      {/* Footer */}
      <footer
        className={`w-full mt-10 p-4 text-center text-xs text-gray-500 border-t ${darkMode ? "border-gray-700" : "border-gray-300"
          }`}
      >
        {/* Top Links */}
        <div className="mb-2 flex flex-wrap justify-center items-center gap-2">
          <span className="cursor-pointer hover:underline">About Us</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Cookie Policy</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Privacy Policy</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Terms and Conditions</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Refunds Policy</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Contact Us</span>
        </div>

        {/* Copyright */}
        <div>Copyright@2024-25 DB Corp Ltd. All Rights Reserved</div>
      </footer>
    </div>
  );
};

export default Account;
