import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const RightPanel = () => {
  const { darkMode } = useContext(ThemeContext);

  // Correct classes for dark and light mode
  const bgClass = darkMode ? "bg-zinc-900" : "bg-white";
  const textClass = darkMode ? "text-white" : "text-black";
  const borderClass = darkMode ? "border-gray-700" : "border-gray-300";

  return (
    <div className="flex flex-col sticky top-0 gap-6">

      {/* Live Match Section */}
      <div className={`p-4 rounded-md shadow-md border ${borderClass} ${bgClass} ${textClass}`}>
        <h3 className="font-bold mb-2 text-lg">Live Match</h3>
        <p>Team A vs Team B - 2nd Innings</p>
        <p>Score: 150/3</p>
      </div>

      {/* Rashifal Section */}
      <div className={`p-4 rounded-md shadow-md border ${borderClass} ${bgClass} ${textClass}`}>
        <h3 className="font-bold mb-2 text-lg">राशिफल</h3>
        <ul className="list-disc list-inside text-sm">
          <li>मेष: आज भाग्य आपके साथ है।</li>
          <li>वृष: ध्यान रखें, खर्च कम करें।</li>
          <li>मिथुन: नया अवसर मिलेगा।</li>
          <li>कर्क: स्वास्थ्य पर ध्यान दें।</li>
        </ul>
      </div>

      {/* Footer Links Section */}
      <div className={`p-4 rounded-md shadow-md border ${borderClass} ${bgClass} ${textClass} text-sm flex flex-col gap-2`}>
        <p className="font-semibold">Quick Links:</p>
        <p className="flex flex-wrap gap-2">
          Advertise with Us | DB Reporter | Sitemap | Terms & Conditions and Grievance Redressal Policy | Contact Us | RSS | Cookie Policy | Privacy Policy
        </p>

        <p className="font-semibold mt-4">Our Divisions:</p>
        <ul className="flex flex-col gap-1">
          <li>DainikBhaskar.com</li>
          <li>DivyaBhaskar.com</li>
          <li>BhaskarEnglish.in</li>
          <li>DivyaMarathi.com</li>
          <li>MoneyBhaskar.com</li>
          <li>BhaskarAd.com</li>
        </ul>

        <p className="mt-4 text-xs">{`Copyright © 2024-25 DB Corp ltd., All Rights Reserved`}</p>
        <p className="text-xs">This website follows the DNPA Code of Ethics.</p>
      </div>
    </div>
  );
};

export default RightPanel;
