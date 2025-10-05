import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Footer() {
  const { darkMode } = useContext(ThemeContext);

  const trendingTopics = [
    "RSS Sangh History", "Rules Change 2025", "Asia Cup Trophy", "Uttarakhand Journalist Death",
    "DA Hike 2025", "Mohsin Naqvi Asia Cup", "US Funding Bill", "NCRB Crime Report",
    "Benjamin Netanyahu", "Omeprazole Side Effects", "Lawrence Bishnoi", "Mukesh Ambani Gautam Adani",
    "Bihar CM", "Jabalpur Bus Accident", "AUS W Vs NZ W LIVE Score", "Vijay Rally Stampede",
    "Mallikarjun Kharge", "Diwali Bonus", "Rajasthan Rain", "Bihar Election 2025 LIVE",
    "Philippines Earthquake Photos", "Lucknow Thai Sex Racket", "Sagar HDFC Fraud",
    "MP IAS Transfer List 2025", "Stock Market Update", "Mahila Rojgar Yojana", "Zubeen Garg",
    "IMD Weather Update"
  ];

  const localNews = [
    "Chhindwara Cough Syrup Case", "Delhi BMW Accident Case", "Indore Sheetlamata Bazar Love Jihad Case",
    "Bhopal Woman Daughter Roof Fall Death", "Indore Ex Boyfriend Activa Attack VIDEO", 
    "Kailash Vijayvargiya Rahul Gandhi Remark", "Bihar Mahila Rojgar Yojana 2025",
    "BJP MLA Nandkishor Gurjar vs Azam Khan", "Droupadi Murmu Mathura Vrindavan Visit",
    "Maa Shakambhari Siddhpeeth Drone VIDEO", "Lado Laxmi App Downloads", 
    "Gurugram China Garden Restaurant Case", "Ajit Pawar Karj Mafi Viral Video",
    "Bahraich Wolf Attack Photos", "Azamgarh Child Murder Photos", 
    "UP Bareilly Kanpur Jumma Namaz Photos", "Raipur Tire Factory Fire Photos",
    "Raipur Man Rescue Photos", "Bihar Election 2025 Vote Counting Rules",
    "Divyang PRC 1000 Crore Scam Case", "Balrampur Child Injection Death Case",
    "CG Girl Gangrape Update", "Delhi Baba Sexual Assault Case",
    "Raipur Oil Factory Fire Accident VIDEO", "Fake Account Holder APK",
    "Raipur Naxal Husband Wife Arrest Case", "CG Coal Scam ED Raid Update",
    "Morena Father Daughter Assault VIDEO"
  ];

  const todayWeather = [
    "पटना, बांका समेत 10 जिलों में तेज बारिश", "यूपी में दशहरे पर 36 जिलों में बारिश का अलर्ट",
    "हरियाणा के 3 जिलों में बारिश, रावण के पुतले भीगे", "आगरा में छाये बादल, ठंडी हवा चलने से मौसम सुहाना",
    "अमृतसर में अपनी फसल को खुद नष्ट कर रहे किसान", "बीकानेर में फिर बदला मौसम का मिजाज",
    "मुजफ्फरपुर में बारिश से दुकानदारों की कमाई पर संकट", "अलवर में मानसून के बाद भी बरसात",
    "'कर्ज लेकर दुकान लगाया था, सब चौपट हो गया'", "दरभंगा में बारिश से बढ़ी परेशानी, मेले पर असर",
    "गोरखपुर में मेले का मजा बारिश ने बिगाड़ा", "छत्तीसगढ़ में बिजली गिरने से 6 की मौत...इनमें 2 महिलाएं",
    "युवती से मिलने घर आए परिचित ने किया रेप", "जालंधर में अचानक बदला मौसम, झमाझम बारिश",
    "चित्तौड़गढ़ में इस बार औसत से ज्यादा बरसे मेघ", "जयपुर सहित 24 जिलों में आज तेज बारिश का अलर्ट",
    "कानपुर के ग्रीनपार्क स्टेडियम में जमकर बरसे रन", "समस्तीपुर में पूजा पंडाल और दुकानों के बाहर पानी",
    "लखनऊ में आज बरसात का अलर्ट", "धनबाद, बोकारो, रांची सहित 11 जिलों में आज भारी बारिश"
  ];

  const groupSites = [
    "DainikBhaskar.com",
    "DivyaBhaskar.com",
    "DivyaMarathi.com",
    "MoneyBhaskar.com"
  ];

  const renderGridResponsive = (items) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-1">
      {items.slice(0, 28).map((item, idx) => (
        <span
          key={idx}
          className={`text-[12px] break-words hover:text-orange-500 ${
            darkMode ? "text-gray-300" : "text-gray-800"
          }`}
        >
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <footer
      className={`p-4 mt-8 border-t text-sm ${
        darkMode
          ? "bg-zinc-900 text-white border-gray-700"
          : "bg-stone-100 text-black border-gray-300"
      }`}
    >
      {/* Trending Topics */}
      <div className="mb-4">
        <h3 className="font-bold mb-1">Trending Topics</h3>
        {renderGridResponsive(trendingTopics)}
      </div>

      {/* Local News */}
      <div className="mb-4">
        <h3 className="font-bold mb-1">Local News</h3>
        {renderGridResponsive(localNews)}
      </div>

      {/* Today Weather */}
      <div className="mb-4">
        <h3 className="font-bold mb-1">Today Weather Update</h3>
        {renderGridResponsive(todayWeather)}
      </div>

      {/* Group Sites */}
      <div className="mb-4">
        <h3 className="font-bold mb-1">Our Group Site Links</h3>
        <div className="flex gap-2 flex-wrap">
          {groupSites.map((site, idx) => (
            <a
              key={idx}
              href={`https://${site}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-[12px] break-words hover:text-orange-500 ${
                darkMode ? "text-gray-300" : "text-gray-800"
              }`}
            >
              {site}
            </a>
          ))}
        </div>
      </div>

      <div className={`text-center mt-4 text-[11px] ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
        &copy; {new Date().getFullYear()} Your News Portal. All rights reserved.
      </div>
    </footer>
  );
}
