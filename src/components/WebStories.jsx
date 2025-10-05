import React, { useState, useRef } from "react";

const stories = [
  { id: 1, title: "भारत ने रोमांचक मुकाबले में ऑस्ट्रेलिया को हराया", video: "/story1.mp4" },
  { id: 2, title: "मानसून की पहली बारिश ने दिलाया राहत का अहसास", video: "/story2.mp4" },
  { id: 3, title: "Women's World Cup: भारत ने किया शानदार प्रदर्शन", video: "/story3.mp4" },
  { id: 4, title: "राज्य चुनाव: प्रमुख पार्टियों के रुझान", video: "/story4.mp4" },
  { id: 5, title: "बॉलीवुड अपडेट: नई फिल्म रिलीज", video: "/story5.mp4" },
];

const WebStories = () => {
  return (
    <div className="px-4 mt-6 md:px-8 lg:px-16 py-6">
      

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {stories.map((story) => (
          <VideoCard key={story.id} story={story} />
        ))}
      </div>
    </div>
  );
};

const VideoCard = ({ story }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    setIsPlaying(true);
    videoRef.current.play();
  };

  return (
    <div
      className="bg-gray-900 rounded-lg overflow-hidden cursor-pointer relative aspect-[9/16] md:aspect-[3/4]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <video
        ref={videoRef}
        src={story.video}
        className="w-full h-full object-cover"
        muted
        playsInline
      />

      {/* Title overlay */}
      <div className="absolute bottom-0 w-full bg-black bg-opacity-50 p-2">
        <p className="text-white text-sm md:text-base font-semibold">{story.title}</p>
      </div>

      {/* Play button overlay */}
      {!isPlaying && (
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <button onClick={handlePlay} className="p-2 bg-black bg-opacity-50 rounded-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-12 w-12 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              stroke="none"
            >
              <path d="M4 2v20l18-10L4 2z" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default WebStories;
