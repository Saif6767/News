import React, { useContext } from "react";
import { ChevronRight, Play, Facebook, Twitter, Link2 } from "lucide-react";
import { ThemeContext } from "./ThemeContext";

export default function MainNewsSection() {
  const { darkMode } = useContext(ThemeContext);

  const articles = [
    {
      title: "जयती घोष का कॉलम: पूरी दुनिया में निवेश के नए पैटर्न उभरकर सामने आ रहे हैं",
      category: "ऑपिनियन",
      authorImg: "https://via.placeholder.com/100x100",
    },
    {
      title: "शीला भट्ट का कॉलम: ट्रंप की मनमानी ने हमारे लिए नई मुश्किलें खड़ी कीं",
      category: "ऑपिनियन",
      authorImg: "https://via.placeholder.com/100x100",
    },
    {
      title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
      category: "ऑपिनियन",
      authorImg: "https://via.placeholder.com/100x100",
    },
  ];

  const trendingTopics = [
    "ट्रेंड्स",
    "RSS के 100 साल",
    "Women's World Cup",
    "देश",
    "मानसून अपडेट",
  ];

  const news = {
    title:
      "तमिलनाडु, एमपी के बाद केरल में कोल्ड्रफ कफ सिरप बैन: छिंदवाड़ा में 11 बच्चों की मौत; राजस्थान में तीसरी मौत, मंत्री बोले - दवा वजह नहीं",
    image: "https://via.placeholder.com/800x450",
    time: "0:55",
  };

  const lineTopics = ["RSS के 100 साल", "Women's World Cup", "देश", "मानसून अपडेट"];
  const withChevron = ["RSS के 100 साल", "Women's World Cup", "देश", "मानसून अपडेट"];

  return (
    <div className={`w-full`}>
      {/* Main Container */}
      <div
        className={`p-4 sm:p-6 rounded-md shadow-md w-full max-w-4xl mx-auto mt-0 relative transition-colors duration-300 ${
          darkMode ? "bg-zinc-900 text-white" : "bg-white text-black"
        }`}
      >
        {/* Trending Topics */}
        <div className="hidden md:flex gap-2 overflow-x-auto mb-4 no-scrollbar px-1">
          {trendingTopics.map((topic, idx) => {
            const showLine = lineTopics.includes(topic);
            return (
              <span
                key={idx}
                className={`flex items-center gap-1 px-3 py-1 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap transition-colors duration-200 ${
                  showLine
                    ? darkMode
                      ? "bg-zinc-800 border-gray-700 hover:bg-zinc-700"
                      : "bg-gray-100 border-gray-300 hover:bg-gray-200"
                    : darkMode
                    ? "text-orange-400 hover:underline"
                    : "text-orange-500 hover:underline"
                }`}
              >
                {topic}
                {withChevron.includes(topic) && (
                  <ChevronRight
                    size={12}
                    className={darkMode ? "text-white" : "text-black sm:text-[14px]"}
                  />
                )}
              </span>
            );
          })}
        </div>

        {/* Separator */}
        <div
          className={`h-[1px] sm:h-[2px] border-b mb-4 ${
            darkMode ? "border-gray-700" : "border-gray-400"
          }`}
        ></div>

        {/* Video-style Main News */}
        <section
          className={`relative w-full h-[260px] md:h-[400px] rounded-md overflow-hidden shadow-md transition-colors duration-300 ${
            darkMode ? "bg-zinc-900" : "bg-gray-100"
          }`}
        >
          <img src={news.image} alt="main news" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
            <h2 className="text-white text-base md:text-xl font-semibold leading-snug mb-2 cursor-pointer hover:text-orange-400 transition-colors duration-200">
              {news.title}
            </h2>
            <div className="flex items-center gap-2 text-gray-200">
              <div className="w-10 h-10 flex items-center justify-center bg-black/40 rounded-full border border-white/30 cursor-pointer hover:scale-110 transition">
                <Play className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm">{news.time}</span>
            </div>
          </div>
        </section>
      </div>

      {/* Articles Section */}
      <section
        className={`py-8 px-4 md:px-10 transition-colors duration-300 ${
          darkMode ? "bg-zinc-900 text-white" : "bg-white text-black"
        }`}
      >

        <div className="space-y-6">
          {articles.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-start justify-between gap-4 border-b pb-4 ${
                darkMode ? "border-zinc-700" : "border-gray-300"
              }`}
            >
              {/* Left content */}
              <div className="flex-1">
                <p
                  className={`text-sm font-medium px-2 py-1 w-fit rounded-md mb-2 ${
                    darkMode ? "bg-zinc-800 text-gray-300" : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {item.category}
                </p>
                <h3 className="text-lg md:text-xl font-semibold leading-snug hover:text-orange-500 cursor-pointer transition">
                  {item.title}
                </h3>

                {/* Social Icons */}
                <div className="flex items-center gap-3 mt-3 text-gray-500">
                  <Facebook className="w-5 h-5 cursor-pointer hover:text-blue-600" />
                  <Twitter className="w-5 h-5 cursor-pointer hover:text-sky-500" />
                  <Link2 className="w-5 h-5 cursor-pointer hover:text-green-600" />
                </div>
              </div>

              {/* Right content: Author image */}
              <div className="w-full md:w-36 flex-shrink-0">
                <img
                  src={item.authorImg}
                  alt="author"
                  className="w-full h-28 object-cover rounded-md shadow-md"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
