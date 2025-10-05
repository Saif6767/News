// Signup.jsx
import React, { useState, useContext } from "react";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import { Lock, Sun, Moon } from "lucide-react";
import signupImage from "../../../public/login.png";
import { ThemeContext } from '../../components/ThemeContext'; 
import { useNavigate } from "react-router-dom";

const Signup = () => {
   const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const { darkMode } = useContext(ThemeContext);

  // Theme-based classes
  const bgClass = darkMode ? "bg-black text-white" : "bg-white text-black";
  const cardBg = darkMode ? "bg-black" : "bg-white";
  const inputBg = darkMode ? "bg-gray-800 text-white placeholder-gray-400 border-gray-700" : "bg-gray-100 text-black placeholder-gray-600 border-gray-300";
  const footerBg = darkMode ? "bg-neutral-800 text-white" : "bg-gray-100 text-black";

  const handleContinue = () => {
    if (!phone) {
      alert("कृपया मोबाइल नंबर दर्ज करें");
      return;
    }

    // Send OTP API call yahan lag sakta hai
    // axios.post("/api/send-otp", { phone })

    // Redirect with phone number
    navigate("/otp-verify", { state: { phone,name: "सैफ़ अली ख़ान" } });
  };

  return (
    <div className={`min-h-screen flex flex-col ${bgClass}`}>

      {/* Card Center */}
      <div className="flex flex-col items-center justify-start md:justify-center flex-1 mt-4 sm:mt-6 md:mt-0 px-4">
        <div className={`w-full sm:w-4/5 md:w-3/5 lg:w-1/2 xl:max-w-md shadow-lg rounded-xl p-4 sm:p-6 flex flex-col items-center ${cardBg}`}>

          {/* Logo */}
          <div className="flex flex-col items-center mb-3">
            <Sun className="w-5 h-5 text-orange-500 mb-1" />
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-center">
              दैनिक भास्कर
            </h1>
          </div>

          {/* Image */}
          <img
            src={signupImage}
            alt="Signup"
            className="w-full h-28 sm:h-32 md:h-36 object-contain rounded-lg mb-3"
          />

          {/* Phone Input */}
          <div className="w-full sm:w-4/5 mb-3">
            <PhoneInput
              country={"in"}
              value={phone}
              onChange={setPhone}
              inputClass={`w-full rounded-md px-3 py-2 sm:py-2.5 pl-14 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-orange-400 bg-gray-100 text-black placeholder-gray-600 border border-gray-300`}
              dropdownClass={darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}
              buttonClass={darkMode ? "bg-gray-800" : "bg-gray-100"}
              enableAreaCodes={true}
              placeholder="+91 9876543210"
              containerClass="w-full"
            />

          </div>

          {/* Lock Info */}
          <div className="flex flex-col items-center text-xs sm:text-sm text-gray-400 mb-3 text-center">
            <div className="flex items-center justify-center">
              <Lock className="w-3 h-3 mr-1" />
              <span>
                आपका नंबर सुरक्षित है। केवल अकाउंट वेरिफाई के लिए।
              </span>
            </div>
          </div>

          {/* Submit Button */}
          <button 
          onClick={handleContinue}
          className="w-full sm:w-4/5 py-2 sm:py-2.5 bg-orange-500 text-white rounded-md hover:bg-orange-600 mb-3 shadow-lg transition duration-300 text-sm sm:text-base">
            जारी रखें
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className={`text-xs sm:text-sm text-center w-full py-3 sm:py-4 mt-auto ${footerBg}`}>
        <div className="mb-2 flex flex-wrap justify-center items-center gap-2">
          <span className="cursor-pointer hover:underline">About Us</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Cookies Policy</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Terms and Conditions</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Refund Policy</span>
          <span>|</span>
          <span className="cursor-pointer hover:underline">Contact Us</span>
        </div>

        <div>©2024-25 DB Corp Ltd All Rights Reserved</div>
      </footer>
    </div>
  );
};

export default Signup;
