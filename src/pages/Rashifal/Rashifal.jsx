import React, { useContext, useState } from "react";
import Navbar from "../../components/Navbar";
import Banner from "../../components/Banner";
import Category from "../../components/Category";
import FeedbackButton from "../../components/FeedbackButton ";
import RightPanel from "../../components/RightPanel";
import Footer from "../../components/Footer";
import { ThemeContext } from "../../components/ThemeContext";
import ZodiacDetail from "../../components/ZodiacDetail"; // Import the new component

const Rashifal = () => {
  const { darkMode } = useContext(ThemeContext);
  const [selectedZodiac, setSelectedZodiac] = useState(null);

  const zodiacs = [
    { name: "मेष", english: "Aries", symbol: "♈", initials: "मं, मू, मे, हो, घ" },
    { name: "वृषभ", english: "Taurus", symbol: "♉", initials: "व, उ, ए, ओ" },
    { name: "मिथुन", english: "Gemini", symbol: "♊", initials: "क, छ, घ, ड, ह" },
    { name: "कर्क", english: "Cancer", symbol: "♋", initials: "ड, ह" },
    { name: "सिंह", english: "Leo", symbol: "♌", initials: "मा, मी, मू, मे" },
    { name: "कन्या", english: "Virgo", symbol: "♍", initials: "प, पी, पु, ष" },
    { name: "तुला", english: "Libra", symbol: "♎", initials: "र, त" },
    { name: "वृश्चिक", english: "Scorpio", symbol: "♏", initials: "न, य" },
    { name: "धनु", english: "Sagittarius", symbol: "♐", initials: "भ, ध, फ, ढ" },
    { name: "मकर", english: "Capricorn", symbol: "♑", initials: "ख, ज" },
    { name: "कुंभ", english: "Aquarius", symbol: "♒", initials: "ग, स, श" },
    { name: "मीन", english: "Pisces", symbol: "♓", initials: "द, च, ज, थ" },
  ];

  return (
    <div
      className={`${
        darkMode ? "bg-zinc-900 text-white" : "bg-stone-100 text-black"
      } flex flex-col min-h-screen`}
    >
      {/* Navbar */}
      <Navbar />

      {/* Banner (desktop only) */}
      <div className="hidden md:block">
        <Banner />
      </div>

      {/* Category - Mobile horizontal scroll */}
      <div className="md:hidden px-4 mt-2 overflow-x-auto">
        <Category mobile />
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 flex flex-col md:flex-row flex-1 gap-4 mt-4">
        {/* Left - Category (desktop) */}
        <div
          className={`hidden md:block w-1/5 pr-4 border-r ${
            darkMode ? "border-gray-700" : "border-gray-400"
          }`}
        >
          <Category />
        </div>

        {/* Middle - Local News Section */}
        <div className="w-full md:w-3/5 flex flex-col gap-6">
          <div>
            {selectedZodiac ? (
              <ZodiacDetail
                zodiac={selectedZodiac}
                onBack={() => setSelectedZodiac(null)}
              />
            ) : (
              <>
                <h2 className="text-lg font-bold mb-4 border-b-2 border-orange-500 inline-block">
                  राशिफल
                </h2>
                <p className="text-md mb-6">चंद राशि के अनुसार अपनी राशि चुनिए</p>
                <div className="grid grid-cols-4 gap-6">
                  {zodiacs.map((zodiac) => (
                    <div
                      key={zodiac.english}
                      className="text-center cursor-pointer"
                      onClick={() => setSelectedZodiac(zodiac)}
                    >
                      <div className="w-16 h-16 mx-auto mb-2 bg-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-2xl">{zodiac.symbol}</span>
                      </div>
                      <p className="text-sm">{zodiac.name} ({zodiac.initials})</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right - Panel */}
        <div
          className={`hidden md:block w-1/4 pl-4 border-l ${
            darkMode ? "border-gray-700" : "border-gray-400"
          }`}
        >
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

export default Rashifal;