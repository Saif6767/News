// Local.jsx
import React, { useContext } from "react";
import Navbar from "../../components/Navbar";
import Banner from "../../components/Banner";
import Category from "../../components/Category";
import FeedbackButton from "../../components/FeedbackButton ";
import RightPanel from "../../components/RightPanel";
import Footer from "../../components/Footer";
import { ThemeContext } from "../../components/ThemeContext";
import { Facebook, Twitter, Link2 } from 'lucide-react'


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
  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },

  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },

  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },
  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },
  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },
  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },
  {
    title: "दत्तात्रेय होसबाले का कॉलम: संघ की यात्रा में कई लोग सहयोगी रहे हैं",
    category: "ऑपिनियन",
    authorImg: "https://via.placeholder.com/100x100",
  },


];

const Cricket = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`${darkMode ? "bg-zinc-900 text-white" : "bg-stone-100 text-black"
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
          className={`hidden md:block w-1/5 pr-4 border-r ${darkMode ? "border-gray-700" : "border-gray-400"
            }`}
        >
          <Category />
        </div>

        {/* Middle - Local News Section */}
        <div className="w-full md:w-3/5 flex flex-col gap-6">
          <div>
            <h2 className="text-lg font-bold mb-4 border-b-2 border-orange-500 inline-block">
              क्रिकेट
            </h2>

            {/* Cards Grid */}
            <div className={`p-4 rounded-lg transition-colors duration-300 ${darkMode ? "bg-zinc-800 text-white border border-green-500" : "bg-white text-black border border-green-500"
              }`}>
              <h2 className="text-2xl font-bold mb-4">क्रिकेट / Cricket</h2>
              <div className="space-y-6">
                {/* Match 1 */}
                <div className={`p-4 rounded-lg border ${darkMode ? "bg-zinc-800 text-white border-green-500" : "bg-white text-black border-green-500"} transition-colors duration-300`}>
                  <h3 className={`text-lg font-semibold ${darkMode ? "text-green-400" : "text-green-600"}`}>रिजल्ट / Result</h3>
                  <p className="text-sm">पहला टेस्ट, गुजरात, 2 नवंबर, अहमदाबाद</p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <span className="flex items-center">
                        <span className="w-3 h-3 bg-red-600 rounded-full mr-2"></span> भारत / India
                      </span>
                      <span className="text-yellow-400">448-5 d (128.0)</span>
                    </div>
                    <div>
                      <span className="flex items-center">
                        <span className="w-3 h-3 bg-purple-600 rounded-full mr-2"></span> वेस्ट इंडीज / West Indies
                      </span>
                      <span>162-10 (45.1) & 146-10 (45.1)</span>
                    </div>
                  </div>
                  <p className="text-sm mt-2">भारत ने वेस्ट इंडीज को एक पारी और 140 रन से हराया</p>
                </div>
                {/* Match 2 */}
                <div className={`p-4 rounded-lg border ${darkMode ? "bg-zinc-800 text-white border-green-500" : "bg-white text-black border-green-500"} transition-colors duration-300`}>
                  <h3 className={`text-lg font-semibold ${darkMode ? "text-green-400" : "text-green-600"}`}>रिजल्ट / Result</h3>
                  <p className="text-sm">दूसरा टेस्ट, शुक्रवार, 10 नवंबर, दिल्ली</p>
                  <div className="flex items-center justify-between mt-2">
                    <div>
                      <span className="flex items-center">
                        <span className="w-3 h-3 bg-red-600 rounded-full mr-2"></span> भारत / India
                      </span>
                      <span className="text-yellow-400">---</span>
                    </div>
                    <div>
                      <span className="flex items-center">
                        <span className="w-3 h-3 bg-purple-600 rounded-full mr-2"></span> वेस्ट इंडीज / West Indies
                      </span>
                      <span>---</span>
                    </div>
                  </div>
                  <p className="text-sm mt-2">मैच अभी शुरू नहीं हुआ (04:00 GMT)</p>
                </div>
              </div>
            </div>
            <section
              className={`py-8 px-4 md:px-10 transition-colors duration-300 ${darkMode ? "bg-zinc-900 text-white" : "bg-white text-black"
                }`}
            >

              <div className="space-y-6">
                {articles.map((item, index) => (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-start justify-between gap-4 border-b pb-4 ${darkMode ? "border-zinc-700" : "border-gray-300"
                      }`}
                  >
                    {/* Left content */}
                    <div className="flex-1">
                      <p
                        className={`text-sm font-medium px-2 py-1 w-fit rounded-md mb-2 ${darkMode ? "bg-zinc-800 text-gray-300" : "bg-gray-100 text-gray-600"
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
        </div>

        {/* Right - Panel */}
        <div
          className={`hidden md:block w-1/4 pl-4 border-l ${darkMode ? "border-gray-700" : "border-gray-400"
            }`}
        >
          <RightPanel />
        </div>
      </div>

      {/* Feedback Button */}
      <div className="fixed bottom-4 right-4 md:static">
        <FeedbackButton />
      </div>
      <Footer />
    </div>
  );
};

export default Cricket;
