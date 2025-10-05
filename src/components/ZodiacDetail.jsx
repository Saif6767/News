import React from "react";

const ZodiacDetail = ({ zodiac, onBack }) => {
  // Sample data for demonstration (replace with dynamic data if available)
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const astrologer = "डॉ. अजय शास्त्री";
  const prediction = `आज का दिन आपके लिए शुभ रहेगा। कार्यों में सफलता मिलने की संभावना है। पारिवारिक सुख-शांति बनी रहेगी।`;

  return (
    <div className="p-4">
      <button
        className="mb-4 px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600"
        onClick={onBack}
      >
        वापस
      </button>
      <h2 className="text-2xl font-bold mb-4">{zodiac.name} | {zodiac.english}</h2>
      <p className="text-sm mb-2">({zodiac.initials})</p>
      <p className="text-sm mb-2">तारीख: {currentDate}</p>
      <div className="flex items-center mb-4">
        <img
          src="https://via.placeholder.com/50" // Replace with astrologer image
          alt="Astrologer"
          className="w-12 h-12 rounded-full mr-2"
        />
        <p className="text-sm">{astrologer}</p>
      </div>
      <h3 className="text-lg font-semibold mb-2">चंद्र राशि के अनुसार</h3>
      <p className="text-sm">{prediction}</p>
    </div>
  );
};

export default ZodiacDetail;