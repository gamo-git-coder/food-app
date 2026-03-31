import { useState } from "react";
import "tailwindcss";

function Settings() {

  const [darkMode, setDarkMode] = useState(false);

const toggleTheme = () => {
  setDarkMode(!darkMode);

  if (!darkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
};
  return (
    <div className="min-h-screen flex flex-col items-center justify-center 
    bg-white dark:bg-black text-black dark:text-white">

      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <button
        onClick={toggleTheme}
        className="px-6 py-3 rounded bg-purple-600 text-white
        transition duration-300 hover:scale-110"
      >
        Toggle Dark / Light Mode
      </button>

    </div>
  );
}

export default Settings;
