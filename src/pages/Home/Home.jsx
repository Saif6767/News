// Home.jsx
import React, { useContext } from 'react';
import Navbar from '../../components/Navbar';
import Banner from '../../components/Banner';
import Category from '../../components/Category';
import MainNewsSection from '../../components/MainNewsSection';
import FeedbackButton from '../../components/FeedbackButton ';
import RightPanel from '../../components/RightPanel';
import Footer from '../../components/Footer';
import { ThemeContext } from '../../components/ThemeContext';

const trendingTopics = [
  "ट्रेंड्स",
  "RSS के 100 साल",
  "Women's World Cup",
  "देश",
  "मानसून अपडेट",
];

const Home = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div className={`${darkMode ? "bg-zinc-900 text-white" : "bg-stone-100 text-black"} flex flex-col min-h-screen`}>
      {/* Navbar */}
      <Navbar />

      {/* Banner (desktop only) */}
      <div className="hidden md:block">
        <Banner />
      </div>

      {/* Category - Mobile horizontal scroll */}
      <div className="md:hidden px-4 mt-2 overflow-x-auto">
        <Category mobile />

        {/* Trending Topics below Category on mobile */}
        <div className="flex gap-2 overflow-x-auto mt-1 no-scrollbar">
          {trendingTopics.map((topic, idx) => (
            <span
              key={idx}
              className={`flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap hover:bg-orange-500 ${
                darkMode ? "bg-gray-800 text-white" : "bg-gray-200 text-black"
              }`}
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row flex-1 gap-4 mt-4">
        {/* Left - Category (desktop) */}
        <div className={`hidden md:block w-1/5 pr-4 border-r ${darkMode ? "border-gray-700" : "border-gray-400"}`}>
          <Category />
        </div>

        {/* Middle - Main News */}
        <div className="w-full md:w-3/5 flex flex-col gap-4">
          <MainNewsSection />
        </div>

        {/* Right - Panel */}
        <div className={`hidden md:block w-1/4 pl-4 border-l ${darkMode ? "border-gray-700" : "border-gray-400"}`}>
          <RightPanel />
        </div>
      </div>

      {/* Feedback Button */}
      <div className="fixed bottom-4 right-4 md:static">
        <FeedbackButton />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;


