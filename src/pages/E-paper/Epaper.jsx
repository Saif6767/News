import React, { useState, useContext } from "react";
import {
  User,
  ChevronUp,
  ChevronDown,
  Sun,
  Moon,
  Settings,
  LogOut,
  MessageSquare,
} from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../../components/ThemeContext";
import EPaperMagazinesGrid from "../../components/EPaperMagazinesGrid";

export default function EPaper({ onBack }) {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [showUserModal, setShowUserModal] = useState(false);

  const bgColor = darkMode ? "#18181b" : "#ffffff";
  const cardBg = darkMode ? "#27272a" : "#f9fafb";

  const editData = {
    name: "सैफ अली खान",
    phone: "+91 9876543210",
  };

  return (
    <div
      className={`relative min-h-screen transition-all duration-300 ${
        darkMode ? "bg-[#1b1b1b] text-white" : "bg-gray-50 text-black"
      }`}
    >
      {/* ===== HEADER ===== */}
      <header
        className="w-full flex items-center justify-between p-2 border-b sticky top-0 z-50 transition-all duration-300"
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

                <Link
                  to="/account-settings"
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
                  onClick={() => alert("आप सफलतापूर्वक लॉग आउट हो गए हैं!")}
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
      </header>

      {/* ===== MAIN EPAPER SECTION ===== */}
      <div className="relative flex flex-col items-center justify-center text-center py-16 px-4 overflow-hidden">
        {/* Background overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://i.ibb.co/z64bY9y/db-bg.jpg')",
          }}
        ></div>

        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center justify-center gap-2 mb-6">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/8/8d/Dainik_Bhaskar_Group_Logo.png"
              alt="Dainik Bhaskar"
              className="w-10 h-10"
            />
            <h1 className="text-2xl font-bold">दैनिक भास्कर ई-पेपर</h1>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            दैनिक भास्कर ई-पेपर में आपका स्वागत है
          </h2>
          <p className="text-lg mb-8 leading-relaxed">
            अपने शहर समेत 11 राज्यों के 270 शहरों के ई-पेपर <br />
            कहीं भी और कभी भी पढ़ें
          </p>

          <div className="flex justify-center mb-8">
            <img
              src="https://i.ibb.co/Qkdp7vC/db-laptop.png"
              alt="E-paper preview"
              className="w-full max-w-md rounded-md shadow-lg"
            />
          </div>

          <button
            onClick={onBack}
            className="bg-orange-500 hover:bg-orange-600 transition text-white font-semibold px-8 py-3 rounded"
          >
            पढ़ने के लिए लॉगिन करें
          </button>
        </div>
      </div>

      {/* ===== MAGAZINES GRID ===== */}
      <EPaperMagazinesGrid />
    </div>
  );
}
