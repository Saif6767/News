import React, { useContext } from "react";
import Navbar from '../../components/Navbar';
import Category from '../../components/Category';
import { FaSearch } from "react-icons/fa";
import FeedbackButton from '../../components/FeedbackButton ';
import RightPanel from '../../components/RightPanel';
import { ThemeContext } from "../../components/ThemeContext"; // Ensure path is correct

const trendingTopics = [
    "ट्रेंड्स",
    "RSS के 100 साल",
    "Women's World Cup",
    "देश",
    "मानसून अपडेट",
];

const Searchbar = () => {
    const { darkMode } = useContext(ThemeContext);

    const bgClass = darkMode ? "bg-black text-white" : "bg-white text-black";
    const inputBg = darkMode ? "bg-gray-900 text-white placeholder-gray-400" : "bg-gray-100 text-black placeholder-gray-600";
    const trendingBg = darkMode ? "bg-gray-800 text-white hover:bg-gray-700" : "bg-gray-200 text-black hover:bg-gray-300";

    return (
        <div className={`flex flex-col min-h-screen ${bgClass}`}>
            {/* Navbar */}
            <div className="hidden md:block">
                <Navbar />
            </div>

            {/* Main content */}
            <div className="container mx-auto px-4 flex flex-col md:flex-row flex-1 gap-4 mt-4 md:mt-20">
                
                {/* Left - Category (desktop) */}
                <div className="hidden md:block w-1/6 border-r border-gray-400 pr-3">
                    <Category />
                </div>

                {/* Middle - Main News / Search */}
                <div className="w-full md:w-7/12 flex justify-center items-start">
                    <div className="w-full max-w-3xl relative flex flex-col gap-4">
                        {/* Search Input */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search..."
                                className={`w-full pr-12 pl-4 py-3 text-lg rounded-md border border-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-500 ${inputBg}`}
                            />
                            {/* Search Icon */}
                            <button className="absolute right-0 top-0 h-full px-4 flex items-center justify-center bg-orange-500 rounded-r-md">
                                <FaSearch className={`text-black text-lg`} />
                            </button>
                        </div>

                        {/* Trending Topics */}
                        <div className="flex gap-2 overflow-x-auto mt-2 no-scrollbar">
                            {trendingTopics.map((topic, idx) => (
                                <span
                                    key={idx}
                                    className={`flex-shrink-0 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${trendingBg}`}
                                >
                                    {topic}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right - Panel */}
                <div className="hidden md:block w-1/5 border-l border-gray-400 pl-4">
                    <RightPanel />
                </div>
            </div>

            {/* Feedback Button */}
            <div className="fixed bottom-4 right-4 md:static">
                <FeedbackButton />
            </div>
        </div>
    );
};

export default Searchbar;
