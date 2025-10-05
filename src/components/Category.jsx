import React, { useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import {
  FaNewspaper,
  FaMapMarkerAlt,
  FaFlag,
  FaStar,
  FaFutbol,
  FaFilm,
  FaGraduationCap,
  FaBriefcase,
  FaHeart,
  FaLightbulb,
  FaFemale,
  FaGlobe,
  FaRocket,
  FaLaptop,
  FaExclamationTriangle,
  FaCommentDots,
  FaBookOpen,
  FaFlask,
  FaTools,
} from "react-icons/fa";
import { ThemeContext } from "./ThemeContext";

export default function Category({ mobile }) {
  const { darkMode } = useContext(ThemeContext);
  const location = useLocation();

  // 👇 Scroll to top when route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const categories = [
    { name: "टॉप न्यूज़", icon: <FaNewspaper />, path: "/" },
    { name: "राज्य-शहर", icon: <FaMapMarkerAlt />, path: "/local" },
    { name: "बिहार चुनाव", icon: <FaFlag />, path: "/bihar-election" },
    { name: "भास्कर", icon: <FaStar />, path: "/bhaskar-khaas" },
    { name: "क्रिकेट", icon: <FaFutbol />, path: "/sports/cricket" },
    { name: "DB ओरिजिनल", icon: <FaNewspaper />, path: "/db-original" },
    { name: "स्पोर्ट", icon: <FaFutbol />, path: "/sports" },
    { name: "बॉलीवुड", icon: <FaFilm />, path: "/entertainment" },
    { name: "जॉब-एजुकेशन", icon: <FaGraduationCap />, path: "/career" },
    { name: "बिज़नेस", icon: <FaBriefcase />, path: "/business" },
    { name: "लाइफ स्टाइल", icon: <FaHeart />, path: "/lifestyle" },
    { name: "जीवन मंत्रा", icon: <FaLightbulb />, path: "/jeevan-mantra" },
    { name: "वुमन", icon: <FaFemale />, path: "/women" },
    { name: "देश", icon: <FaGlobe />, path: "/national" },
    { name: "विदेश", icon: <FaGlobe />, path: "/international" },
    { name: "राशिफल", icon: <FaRocket />, path: "/rashifal" },
    { name: "टेक-ऑटो", icon: <FaLaptop />, path: "/tech-auto" },
    { name: "फेक न्यूज़ एक्सपोज़", icon: <FaExclamationTriangle />, path: "/no-fake-news" },
    { name: "ओपिनियन", icon: <FaCommentDots />, path: "/opinion" },
    { name: "मधुरिमा", icon: <FaBookOpen />, path: "/madhurima" },
    { name: "मैगज़ीन", icon: <FaBookOpen />, path: "/magazine" },
    { name: "लाइफ साइंस", icon: <FaFlask />, path: "/happy-life" },
    { name: "यूटिलिटी", icon: <FaTools />, path: "/utility" },
  ];

  // 🟠 Highlighted style
  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `flex items-center gap-3 text-base cursor-pointer transition-colors duration-200 ${
      isActive
        ? "text-orange-500 font-semibold"
        : darkMode
        ? "text-white hover:text-orange-400"
        : "text-black hover:text-orange-500"
    }`;
  };

  if (mobile) {
    // 📱 Mobile view
    return (
      <div className="flex gap-4 pb-2 overflow-x-auto">
        {categories.map((cat, idx) => {
          const isActive = location.pathname === cat.path;
          return (
            <Link
              to={cat.path}
              key={idx}
              className={`flex flex-col items-center min-w-[80px] text-xs ${
                isActive ? "text-orange-500 font-semibold" : darkMode ? "text-white" : "text-black"
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
            </Link>
          );
        })}
      </div>
    );
  }

  // 💻 Desktop view
  return (
    <div
      className={`p-6 flex flex-col gap-3 ${
        darkMode
          ? "bg-zinc-900 text-white border border-gray-700"
          : "bg-white text-black border border-gray-300"
      }`}
    >
      {categories.map((cat, idx) => (
        <Link to={cat.path} key={idx} className={getLinkClass(cat.path)}>
          <span className="text-orange-500">{cat.icon}</span>
          <span>{cat.name}</span>
        </Link>
      ))}

      {/* Download App & Follow Us - Desktop only */}
      <div
        className={`mt-6 border-t pt-4 hidden lg:flex flex-col items-center gap-4 ${
          darkMode ? "border-gray-700 text-white" : "border-gray-300 text-black"
        }`}
      >
        <p className="font-semibold text-xs">Download App from</p>
        <img src="/playstore.png" alt="Playstore" className="h-16" />

        <div className="flex flex-col gap-2 items-center">
          <p className="font-semibold text-xs">Follow us on</p>
          <div className="flex gap-5 text-2xl mt-1">
            <FaFacebookF className="hover:text-blue-600 cursor-pointer" />
            <FaTwitter className="hover:text-blue-400 cursor-pointer" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer" />
            <FaYoutube className="hover:text-red-600 cursor-pointer" />
          </div>
        </div>
      </div>
    </div>
  );
}
