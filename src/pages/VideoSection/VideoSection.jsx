// VideoSection.jsx
import React, { useState, useContext, useRef } from 'react';
import Navbar from '../../components/Navbar';
import Banner from '../../components/Banner';
import { ThemeContext } from '../../components/ThemeContext';

const videos = [
  { id: 1, title: "Kapil Show", description: "2 min phela", src: "/video1.mp4" },
  { id: 2, title: "Mahabharat", description: "3 min phela", src: "/video2.mp4" },
  { id: 3, title: "Ramayan", description: "4 min phela", src: "/video3.mp4" },
  { id: 4, title: "Weather Kharab H", description: "5 min phela", src: "/video4.mp4" },
  { id: 5, title: "12 घंटे पहले", description: "6 min phela", src: "/video5.mp4" },
  { id: 6, title: "V 1 सप्ताह", description: "1 min phela", src: "/video6.mp4" },
];

const VideoCard = ({ video }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);
  const { darkMode } = useContext(ThemeContext);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const cardBg = darkMode ? "bg-gray-900 border-gray-700" : "bg-white border-gray-300";
  const titleColor = darkMode ? "text-white" : "text-black";
  const descColor = darkMode ? "text-gray-300" : "text-gray-700";

  return (
    <div className={`relative rounded-md shadow-md overflow-hidden border w-full ${cardBg}`}>
      {/* Video */}
      <video
        ref={videoRef}
        src={video.src}
        className="w-full h-96 object-cover"
      />

      {/* Play/Pause Button (background removed) */}
      <button
        onClick={togglePlay}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                   text-4xl opacity-80 hover:opacity-100"
      >
        {isPlaying ? "❚❚" : "▶"}
      </button>

      {/* Description / Post info */}
      <div className="p-3">
        <h3 className={`text-base font-semibold mb-1 ${titleColor}`}>{video.title}</h3>
        <p className={`text-sm ${descColor}`}>{video.description}</p>
      </div>
    </div>
  );
};

const VideoSection = () => {
  const { darkMode } = useContext(ThemeContext);
  const bgClass = darkMode ? "bg-zinc-900 text-white" : "bg-stone-100 text-black";

  return (
    <div className={`flex flex-col min-h-screen ${bgClass}`}>
      {/* Navbar */}
      <Navbar />

      {/* Banner hidden on small screens */}
      <div className="hidden md:block">
        <Banner />
      </div>

      {/* Video Grid */}
      <div className="container mx-auto px-4 py-6">
        <h2 className="text-2xl font-bold mb-4">वीडियो सेक्शन</h2>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {videos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
