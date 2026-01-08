// src/components/lists/CityList.tsx
import React, { useState } from "react";
import { MapPin, ChevronDown, ChevronUp } from "lucide-react";
import type { City } from "../../types";

interface CityListProps {
  cities: City[];
  setFilter: (key: "city", value: string) => void;
  activeCity: string;
}

const CityList: React.FC<CityListProps> = ({
  cities,
  setFilter,
  activeCity,
}) => {
  const [showAll, setShowAll] = useState(false);

  if (!Array.isArray(cities) || cities.length === 0) {
    return (
      <p className="text-gray-500 text-sm py-2">Asnjë qytet i disponueshëm</p>
    );
  }

  const visibleCities = showAll ? cities : cities.slice(0, 4);
  const hasMore = cities.length > 4;

  const handleClick = (name: string) => {
    setFilter("city", activeCity === name ? "" : name);
  };

  return (
    <div className="space-y-1.5">
      <ul className="space-y-1">
        {visibleCities.map((city) => {
          const isActive = activeCity === city.name;
          return (
            <li
              key={city.id}
              onClick={() => handleClick(city.name)}
              className={`
                group flex items-center justify-between px-3 py-2.5 rounded-lg
                transition-all duration-300 cursor-pointer select-none
                ${
                  isActive
                    ? "bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 font-medium border border-purple-500/40 shadow-md"
                    : "text-gray-400 hover:bg-white/5 hover:text-purple-300 hover:border-white/10 border border-transparent"
                }
              `}
            >
              <span className="flex items-center text-sm truncate">
                <MapPin className="w-3.5 h-3.5 mr-2 text-purple-400 flex-shrink-0" />
                {city.name}
              </span>
              {city.count !== undefined && (
                <span className="text-xs opacity-70">({city.count})</span>
              )}
            </li>
          );
        })}
      </ul>

      {/* Butoni "Shiko më shumë" – vetëm nëse ka më shumë se 4 */}
      {hasMore && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full mt-3 flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:bg-white/5 rounded-lg"
        >
          {showAll ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Shiko më pak
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Shiko më shumë ({cities.length - 4} të tjera)
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default CityList;
