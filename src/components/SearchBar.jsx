import { useRef, useEffect, useState } from "react";

export default function SearchBar({ city, setCity, suggestions, setSuggestions, fetchWeather }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setSuggestions([]);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [setSuggestions]);

  const confirmSelection = (selected) => {
    if (!selected) return;
    // Pass full city object to fetchWeather
    fetchWeather(selected);
    setSuggestions([]);
    setActiveIndex(-1);

    // Keep the input value as fullName
    setCity(selected.fullName || selected.name);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0) confirmSelection(suggestions[activeIndex]);
      else confirmSelection({ fullName: city }); // fallback for manual typing
    } else if (e.key === "Escape") {
      setSuggestions([]);
      setActiveIndex(-1);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md mb-6">
      <input
        ref={inputRef}
        type="text"
        value={city}
        onChange={(e) => {
          setCity(e.target.value);
          setActiveIndex(-1);
        }}
        onKeyDown={handleKeyDown}
        placeholder="Enter city name..."
        className="w-full p-3 rounded-xl text-black border border-gray-400 shadow-md bg-white/90 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
      />

      <button
        onClick={() => confirmSelection({ fullName: city })}
        className="absolute right-2 top-2 bg-blue-600 px-4 py-2 rounded-xl text-white shadow hover:bg-blue-700 transition"
      >
        Search
      </button>

      {suggestions.length > 0 && (
        <ul className="absolute bg-white/95 text-black w-full rounded-xl mt-1 border border-gray-300 shadow-lg z-50 max-h-60 overflow-y-auto">
          {suggestions.map((s, i) => (
            <li
              key={i}
              onMouseDown={(e) => {
                e.preventDefault();
                confirmSelection(s);
              }}
              onMouseEnter={() => setActiveIndex(i)}
              className={`p-2 cursor-pointer transition ${
                i === activeIndex ? "bg-blue-200 font-semibold" : "hover:bg-blue-100"
              }`}
            >
              {s.fullName || s.name} {/* Show city, state, country */}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
