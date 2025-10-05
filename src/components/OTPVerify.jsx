import React, { useState, useContext, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ThemeContext } from "./ThemeContext";
import { ArrowLeft, CheckCircle } from "lucide-react";

const OTPVerify = () => {
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpInputs, setOtpInputs] = useState(["", "", "", ""]);
  const [verified, setVerified] = useState(false);
  const { darkMode } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const inputRefs = useRef([]);

  // Signup se phone number receive kare
  const phone = location.state?.phone || localStorage.getItem("tempPhone");

  // OTP generate once on mount
  useEffect(() => {
    const newOtp = Math.floor(1000 + Math.random() * 9000).toString();
    setGeneratedOtp(newOtp);
    console.log("Generated OTP:", newOtp);

    if (phone) {
      localStorage.setItem("tempPhone", phone);
    }
  }, []); // ✅ empty dependency array => sirf ek baar generate

  // Handle OTP input change
  const handleChange = (e, index) => {
    const value = e.target.value.slice(-1);
    const newOtpInputs = [...otpInputs];
    newOtpInputs[index] = value;
    setOtpInputs(newOtpInputs);

    // Focus next input
    if (value && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
    // Focus previous if backspace
    if (!value && inputRefs.current[index - 1]) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredOtp = otpInputs.join("");
    console.log("Entered OTP:", enteredOtp);

    if (enteredOtp === generatedOtp) {
      setVerified(true);
      localStorage.setItem("userPhone", phone);
      localStorage.removeItem("tempPhone");

      setTimeout(() => {
        navigate("/");
      }, 1000);
    } else {
      alert("गलत OTP! कृपया सही OTP डालें।");
    }
  };

  const bgClass = darkMode ? "bg-black text-white" : "bg-white text-black";
  const inputBg = darkMode
    ? "bg-gray-800 text-white border-gray-700"
    : "bg-gray-100 text-black border-gray-300";

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center ${bgClass} px-4`}
    >
      <div
        className={`w-full sm:w-4/5 md:w-3/5 lg:w-1/3 shadow-lg rounded-xl p-6 ${
          darkMode ? "bg-zinc-900" : "bg-white"
        }`}
      >
        {/* Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center text-sm mb-4 hover:underline text-orange-500"
        >
          <ArrowLeft className="w-4 h-4 mr-1" /> वापस जाएं
        </button>

        {/* Header */}
        <h2 className="text-2xl font-semibold mb-4 text-center">
          OTP वेरिफाई करें
        </h2>
        <p className="text-center text-sm text-gray-500 mb-6">
          हमने OTP भेजा है: <span className="font-semibold">{phone}</span>
        </p>

        {/* OTP Input */}
        <form onSubmit={handleSubmit} className="flex flex-col items-center">
          <div className="flex justify-center gap-3 mb-6">
            {otpInputs.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, index)}
                className={`w-10 h-10 sm:w-12 sm:h-12 text-center rounded-md border focus:outline-none focus:ring-2 focus:ring-orange-500 text-lg ${inputBg}`}
              />
            ))}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-3/4 sm:w-1/2 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition duration-300 shadow-md"
          >
            वेरिफाई करें
          </button>
        </form>

        {/* Verified Message */}
        {verified && (
          <div className="flex items-center justify-center mt-6 text-green-500">
            <CheckCircle className="w-5 h-5 mr-2" />
            <span>OTP सफलतापूर्वक वेरिफाई हुआ!</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default OTPVerify;
