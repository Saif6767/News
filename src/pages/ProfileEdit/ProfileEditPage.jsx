import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import {
  User,
  Wallet,
  History,
  Sun,
  Moon,
  LogOut,
  Settings,
  ChevronDown,
  ChevronUp,
  MessageSquare,
} from "lucide-react";
import { ThemeContext } from "../../components/ThemeContext";
import MessageModal from "../../components/MessageModal";

const customColors = {
  "db-black": "#121212",
  "db-gray": "#1f1f1f",
  "db-text": "#e0e0e0",
  "light-bg": "#f9f9f9",
  "light-card": "#ffffff",
  "light-text": "#1f2937",
};

const ProfileEditPage = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [showModal, setShowModal] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [showUserModal, setShowUserModal] = useState(false);
  const [activeSection, setActiveSection] = useState("profile");

  const [userInfo, setUserInfo] = useState({
    name: "सैफ़ अली ख़ान",
    phone: "+91 9670345907",
  });

  const [editData, setEditData] = useState({ ...userInfo });

  const handleAction = (message) => {
    setModalMessage(message);
    setShowModal(true);
  };

  const handleSaveProfile = () => {
    setUserInfo(editData);
    handleAction("प्रोफ़ाइल सफलतापूर्वक अपडेट हो गया!");
  };

  const bgColor = darkMode ? customColors["db-black"] : customColors["light-bg"];
  const cardBg = darkMode ? customColors["db-gray"] : customColors["light-card"];
  const textColor = darkMode ? customColors["db-text"] : customColors["light-text"];

  return (
    <div
      className="min-h-screen flex flex-col justify-between transition-all duration-300"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      {/* Header */}
      <header
        className="w-full flex items-center justify-between p-2 border-b sticky top-0 z-50"
        style={{
          backgroundColor: bgColor,
          borderColor: darkMode ? "#333" : "#d1d5db",
        }}
      >
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col items-center justify-center">
            <Sun className="w-6 h-6 text-orange-500 mb-0.5" />
            <h1 className="text-lg font-bold tracking-wide">दैनिक भास्कर</h1>
          </div>

          {/* Navigation + User */}
          <div className="flex items-center gap-4 md:gap-6">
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
                  className="absolute right-0 mt-2 w-64 shadow-lg rounded-md z-50 p-4 transition-all duration-300"
                  style={{ backgroundColor: cardBg }}
                >
                  <div className="flex flex-col items-start justify-center mb-3">
                    <span className="text-base font-semibold mt-1">
                      {editData.name}
                    </span>
                    <span className="text-base font-semibold mt-1">
                      {editData.phone}
                    </span>
                  </div>
                  <hr
                    className="mb-3"
                    style={{ borderColor: darkMode ? "#444" : "#d1d5db" }}
                  />

                  <Link to='/account-settings'
                    className="w-full text-left py-2 hover:bg-gray-100 dark:hover:bg-zinc-700 rounded flex items-center justify-between"
                  >
                    खाता सेटिंग्स <Settings className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={toggleTheme}
                    className="w-full text-left py-2 hover:bg-gray-100 dark:hover:bg-zinc-700 rounded flex items-center justify-between mt-2"
                  >
                    {darkMode ? "लाइट मोड" : "डार्क मोड"}
                    {darkMode ? (
                      <Sun className="w-4 h-4" />
                    ) : (
                      <Moon className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    onClick={() => handleAction("आप सफलतापूर्वक लॉग आउट हो गए हैं!")}
                    className="w-full text-left py-2 hover:bg-gray-100 dark:hover:bg-zinc-700 rounded flex items-center justify-between text-red-500 font-semibold mt-2"
                  >
                    लॉग आउट <LogOut className="w-4 h-4" />
                  </button>

                  <div
                    className="mt-3 border-t pt-2"
                    style={{ borderColor: darkMode ? "#444" : "#d1d5db" }}
                  >
                    <Link
                      to="/faq"
                      className="text-sm font-semibold hover:text-orange-500 flex items-center justify-between w-full"
                    >
                      FAQs <MessageSquare className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row w-full max-w-7xl mx-auto mt-6 gap-6 px-4 flex-grow">
        {/* Left Sidebar */}
        <div
          className="w-full md:w-1/4 flex flex-col gap-4 p-4 rounded mb-4 md:mb-0"
          style={{ backgroundColor: cardBg }}
        >
          <button
            onClick={() => setActiveSection("profile")}
            className={`flex items-center gap-2 p-3 rounded hover:bg-orange-100 transition ${
              activeSection === "profile" ? "bg-orange-200 font-semibold" : ""
            }`}
          >
            <User /> मेरी प्रोफ़ाइल
          </button>
          <button
            onClick={() => setActiveSection("membership")}
            className={`flex items-center gap-2 p-3 rounded hover:bg-orange-100 transition ${
              activeSection === "membership" ? "bg-orange-200 font-semibold" : ""
            }`}
          >
            <Wallet /> मेंबरशिप विवरण
          </button>
          <button
            onClick={() => setActiveSection("orders")}
            className={`flex items-center gap-2 p-3 rounded hover:bg-orange-100 transition ${
              activeSection === "orders" ? "bg-orange-200 font-semibold" : ""
            }`}
          >
            <History /> ऑर्डर हिस्ट्री
          </button>
          
        </div>

        {/* Right Content */}
        <div
          className="w-full md:w-3/4 p-6 rounded shadow"
          style={{ backgroundColor: cardBg }}
        >
          {activeSection === "profile" && (
            <div>
              <h2 className="text-2xl font-bold mb-4">मेरी प्रोफ़ाइल</h2>
              <div className="flex flex-col gap-4 max-w-md">
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) =>
                    setEditData({ ...editData, name: e.target.value })
                  }
                  className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400 w-full"
                  placeholder="नाम"
                />
                <input
                  type="text"
                  value={editData.phone}
                  onChange={(e) =>
                    setEditData({ ...editData, phone: e.target.value })
                  }
                  className="px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-orange-400 w-full"
                  placeholder="फोन नंबर"
                />
                <button
                  onClick={handleSaveProfile}
                  className="bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition font-semibold w-full"
                >
                  प्रोफ़ाइल अपडेट करें
                </button>
              </div>
            </div>
          )}

          {activeSection === "membership" && (
            <div>
              <h2 className="text-2xl font-bold mb-2">मेंबरशिप विवरण</h2>
              <p className="mb-4">
                अभी तक प्राइम मेंबरशिप नहीं ली गई है।<br />
                प्राइम मेंबरशिप पाने पर आप अनलिमिटेड ई-पेपर पढ़ सकते हैं।
              </p>
              <button className="bg-orange-500 text-white px-5 py-2 rounded hover:bg-orange-600 transition font-semibold w-full">
                प्राइम मेंबरशिप लें
              </button>
            </div>
          )}

          {activeSection === "orders" && (
            <div>
              <h2 className="text-2xl font-bold mb-2">ऑर्डर हिस्ट्री</h2>
              <p>आपने अभी तक कोई मेंबरशिप नहीं ली है।</p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer
        className="w-full p-4 text-center border-t transition-all duration-300"
        style={{
          backgroundColor: darkMode ? "#1c1c1c" : "#fff",
          borderColor: darkMode ? "#333" : "#d1d5db",
          color: darkMode ? "#cfcfcf" : "#4b5563",
        }}
      >
        <div className="mb-2 flex flex-wrap justify-center items-center gap-2 text-sm">
          <Link to="/about" className="hover:text-orange-500 hover:underline">
            About Us
          </Link>
          <span>|</span>
          <Link to="/cookie-policy" className="hover:text-orange-500 hover:underline">
            Cookie Policy
          </Link>
          <span>|</span>
          <Link to="/privacy-policy" className="hover:text-orange-500 hover:underline">
            Privacy Policy
          </Link>
          <span>|</span>
          <Link to="/terms" className="hover:text-orange-500 hover:underline">
            Terms and Conditions
          </Link>
          <span>|</span>
          <Link to="/refunds" className="hover:text-orange-500 hover:underline">
            Refunds Policy
          </Link>
          <span>|</span>
          <Link to="/contact" className="hover:text-orange-500 hover:underline">
            Contact Us
          </Link>
        </div>
        <p className="text-xs">
          Copyright © 2024-25 DB Corp Ltd. All Rights Reserved
        </p>
      </footer>

      {/* Message Modal */}
      <MessageModal
        isOpen={showModal}
        message={modalMessage}
        onClose={() => setShowModal(false)}
        darkMode={darkMode}
      />
    </div>
  );
};

export default ProfileEditPage;
