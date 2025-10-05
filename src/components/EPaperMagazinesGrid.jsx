import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const EPaperMagazinesGrid = () => {
  const { darkMode } = useContext(ThemeContext);

  const magazineEditions = [
    { title: "रससंग", date: "05-10-2025", placeholderText: "Rasrang Magazine" },
    { title: "मैट्रिमोनियल", date: "05-10-2025", placeholderText: "Matrimonial Magazine" },
    { title: "बाल भास्कर", date: "03-10-2025", placeholderText: "Baal Bhaskar" },
    { title: "मधुरिमा", date: "01-10-2025", placeholderText: "Madhurima Magazine" },
    { title: "आहा! जिंदगी", date: new Date().toLocaleDateString("en-GB"), placeholderText: "Aaha! Zindagi" },
    { title: "लक्ष्य", date: new Date().toLocaleDateString("en-GB"), placeholderText: "Lakshya Magazine" },
    { title: "यंग भास्कर", date: "01-10-2025", placeholderText: "Young Bhaskar" },
    { title: "युगल भास्कर", date: "01-10-2025", placeholderText: "Yugal Bhaskar" },
  ];

  return (
    <div
      className={`min-h-screen p-4 sm:p-8 transition-all duration-300 ${
        darkMode ? "bg-[#1b1b1b] text-white" : "bg-gray-50 text-black"
      }`}
    >
      <h2
        className={`text-3xl font-normal mb-8 border-b pb-2 ${
          darkMode ? "border-gray-700" : "border-gray-300"
        }`}
      >
        मैगज़ीन
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {magazineEditions.map((edition, index) => (
          <div key={index} className="flex flex-col">
            <p className="text-lg font-semibold mb-2">{edition.title}</p>

            <div
              className={`rounded shadow-lg overflow-hidden transition-transform duration-300 hover:scale-[1.03] cursor-pointer ${
                darkMode ? "bg-zinc-800" : "bg-gray-100"
              }`}
            >
              <img
                src={`https://via.placeholder.com/300x400?text=${edition.placeholderText.replace(
                  / /g,
                  "+"
                )}`}
                alt={edition.title}
                className={`w-full h-auto object-cover border ${
                  darkMode ? "border-zinc-700" : "border-gray-300"
                }`}
              />
            </div>

            <div
              className={`flex justify-between items-center mt-2 text-sm ${
                darkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              <span>{edition.date}</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 cursor-pointer hover:text-orange-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.684 13.342C8.88 12.753 9 12 9 12s.12-2.347.477-3.922m-7.854 2.551c-.244-.27-.478-.609-.262-1.258l1.314-5.334C4.303 2.515 5 2 5.757 2.378l7.305 3.653c.159.079.314.16.464.249M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-3.044-.555"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EPaperMagazinesGrid;
