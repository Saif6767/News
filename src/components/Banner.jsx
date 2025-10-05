import React, { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export default function Banner() {
  const { darkMode } = useContext(ThemeContext); // ThemeContext se darkMode le rahe hain

  return (
    <div
      className={`overflow-hidden py-30 flex justify-center ${
        darkMode ? "bg-zinc-900" : "bg-zinc-200"
      }`}
    >
      <img src="/add.jpeg" alt="Ad" className="mx-4" />
    </div>
  );
}
