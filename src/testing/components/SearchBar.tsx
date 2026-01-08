import React, { useState, useEffect, useRef } from "react";
import {
  Search,
  Briefcase,
  X,
  ChevronDown,
  MapPin,
  Loader2,
} from "lucide-react";
import axios from "axios";
import type { JobOffer, SearchData } from "../../types";

const API_BASE = "http://localhost:5000";

interface SearchBarProps {
  onSearch?: (data: SearchData) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [position, setPosition] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  const [keywords, setKeywords] = useState("");

  const [uniquePositions, setUniquePositions] = useState<string[]>([]);
  const [uniqueCities, setUniqueCities] = useState<string[]>([]);

  const [filteredPositions, setFilteredPositions] = useState<string[]>([]);
  const [filteredCities, setFilteredCities] = useState<string[]>([]);

  const [isPositionOpen, setIsPositionOpen] = useState(false);
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const positionDropdownRef = useRef<HTMLDivElement>(null);
  const cityDropdownRef = useRef<HTMLDivElement>(null);

  // Ngarko pozicionet dhe qytetet unikë nga API
  useEffect(() => {
    setIsLoading(true);
    axios
      .get<JobOffer[]>(`${API_BASE}/jobOffers`)
      .then((res) => {
        const offers = res.data;

        const positions = [
          ...new Set(offers.map((job) => job.title).filter(Boolean)),
        ].sort();
        setUniquePositions(positions);
        setFilteredPositions(positions);

        const cities = [
          ...new Set(offers.map((job) => job.location).filter(Boolean)),
        ].sort();
        setUniqueCities(cities);
        setFilteredCities(cities);
      })
      .catch((err) => {
        console.error("Error loading job offers:", err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  // Filtrim për pozicionin
  useEffect(() => {
    if (position === "") {
      setFilteredPositions(uniquePositions);
    } else {
      const filtered = uniquePositions.filter((pos) =>
        pos.toLowerCase().includes(position.toLowerCase())
      );
      setFilteredPositions(filtered);
    }
  }, [position, uniquePositions]);

  // Filtrim për qytetin
  useEffect(() => {
    if (selectedCity === "") {
      setFilteredCities(uniqueCities);
    } else {
      const filtered = uniqueCities.filter((city) =>
        city.toLowerCase().includes(selectedCity.toLowerCase())
      );
      setFilteredCities(filtered);
    }
  }, [selectedCity, uniqueCities]);

  // Mbyll dropdown kur klikohet jashtë
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        positionDropdownRef.current &&
        !positionDropdownRef.current.contains(e.target as Node)
      ) {
        setIsPositionOpen(false);
      }
      if (
        cityDropdownRef.current &&
        !cityDropdownRef.current.contains(e.target as Node)
      ) {
        setIsCityOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = () => {
    if (onSearch) {
      onSearch({
        position: position.trim(),
        city: selectedCity.trim(),
        keywords: keywords.trim(),
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      setIsPositionOpen(false);
      setIsCityOpen(false);
      handleSubmit();
    }
    if (e.key === "Escape") {
      setIsPositionOpen(false);
      setIsCityOpen(false);
    }
  };

  const clearField = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    isCity = false
  ) => {
    setter("");
    if (isCity) setSelectedCity("");
  };

  const selectPosition = (pos: string) => {
    setPosition(pos);
    setIsPositionOpen(false);
  };

  const selectCity = (city: string) => {
    setSelectedCity(city);
    setIsCityOpen(false);
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-2xl relative z-50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
        {/* POZICIONI */}
        <div className="relative" ref={positionDropdownRef}>
          <div className="relative group">
            <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-cyan-400 transition-colors pointer-events-none z-10" />
            <input
              type="text"
              placeholder="Cfarë pozicioni kërkon?"
              value={position}
              onChange={(e) => {
                setPosition(e.target.value);
                if (!isPositionOpen) setIsPositionOpen(true);
              }}
              onFocus={() => setIsPositionOpen(true)}
              onKeyDown={handleKeyDown}
              className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 text-sm focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 transition-all cursor-text"
            />
            {position && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clearField(setPosition);
                  setIsPositionOpen(true);
                }}
                className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-400 transition z-10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsPositionOpen(!isPositionOpen)}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10"
            >
              <ChevronDown
                className={`h-4 w-4 text-gray-400 transition-transform ${
                  isPositionOpen ? "rotate-180 text-cyan-400" : ""
                }`}
              />
            </button>
          </div>

          {isPositionOpen && (
            <div className="absolute top-full mt-2 w-full min-w-[250px] bg-slate-900/98 backdrop-blur-2xl border border-cyan-400/40 rounded-xl shadow-2xl shadow-cyan-500/20 max-h-64 overflow-hidden z-[100]">
              <div className="overflow-y-auto max-h-64 scrollbar-thin scrollbar-thumb-cyan-500/30 scrollbar-track-transparent hover:scrollbar-thumb-cyan-500/50">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />
                    <span className="ml-2 text-gray-400 text-sm">
                      Duke ngarkuar...
                    </span>
                  </div>
                ) : filteredPositions.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="text-gray-400 text-sm">Nuk u gjet pozicion</p>
                    <p className="text-gray-500 text-xs mt-1">
                      Provo të shkruash ndryshe
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="px-3 py-2 border-b border-white/10 bg-white/5">
                      <p className="text-xs text-gray-400 font-medium">
                        {filteredPositions.length} rezultat
                        {filteredPositions.length !== 1 ? "e" : ""}
                      </p>
                    </div>
                    {filteredPositions.map((pos, index) => (
                      <button
                        key={index}
                        onClick={() => selectPosition(pos)}
                        className={`w-full px-4 py-3 text-left text-sm transition-all hover:bg-cyan-500/10 flex items-center justify-between group ${
                          position === pos
                            ? "bg-cyan-500/20 text-cyan-300 font-medium"
                            : "text-gray-300"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Briefcase className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                          {pos}
                        </span>
                        {position === pos && (
                          <span className="text-cyan-400 text-xs font-bold">
                            ✓
                          </span>
                        )}
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* QYTETI */}
        <div className="relative" ref={cityDropdownRef}>
          <div className="relative group">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-400 transition-colors pointer-events-none z-10" />
            <input
              type="text"
              placeholder="Në cilin qytet?"
              value={selectedCity}
              onChange={(e) => {
                setSelectedCity(e.target.value);
                if (!isCityOpen) setIsCityOpen(true);
              }}
              onFocus={() => setIsCityOpen(true)}
              onKeyDown={handleKeyDown}
              className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 text-sm focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all cursor-text"
            />
            {selectedCity && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  clearField(setSelectedCity, true);
                  setIsCityOpen(true);
                }}
                className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-400 transition z-10"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCityOpen(!isCityOpen)}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10"
            >
              <ChevronDown
                className={`h-4 w-4 text-gray-400 transition-transform ${
                  isCityOpen ? "rotate-180 text-blue-400" : ""
                }`}
              />
            </button>
          </div>

          {isCityOpen && (
            <div className="absolute top-full mt-2 w-full min-w-[250px] bg-slate-900/98 backdrop-blur-2xl border border-blue-400/40 rounded-xl shadow-2xl shadow-blue-500/20 max-h-64 overflow-hidden z-[100]">
              <div className="overflow-y-auto max-h-64 scrollbar-thin scrollbar-thumb-blue-500/30 scrollbar-track-transparent hover:scrollbar-thumb-blue-500/50">
                {isLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                    <span className="ml-2 text-gray-400 text-sm">
                      Duke ngarkuar...
                    </span>
                  </div>
                ) : filteredCities.length === 0 ? (
                  <div className="px-4 py-8 text-center">
                    <p className="text-gray-400 text-sm">Nuk u gjet qytet</p>
                    <p className="text-gray-500 text-xs mt-1">
                      Provo të shkruash ndryshe
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="px-3 py-2 border-b border-white/10 bg-white/5">
                      <p className="text-xs text-gray-400 font-medium">
                        {filteredCities.length} rezultat
                        {filteredCities.length !== 1 ? "e" : ""}
                      </p>
                    </div>
                    {filteredCities.map((city, index) => (
                      <button
                        key={index}
                        onClick={() => selectCity(city)}
                        className={`w-full px-4 py-3 text-left text-sm transition-all hover:bg-blue-500/10 flex items-center justify-between group ${
                          selectedCity === city
                            ? "bg-blue-500/20 text-blue-300 font-medium"
                            : "text-gray-300"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <MapPin className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                          {city}
                        </span>
                        {selectedCity === city && (
                          <span className="text-blue-400 text-xs font-bold">
                            ✓
                          </span>
                        )}
                      </button>
                    ))}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* FJALË KYÇE */}
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-purple-400 transition-colors pointer-events-none z-10" />
          <input
            type="text"
            placeholder="Fjalë kyçe (opsionale)"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full pl-10 pr-8 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 text-sm focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-400/30 transition-all"
          />
          {keywords && (
            <button
              onClick={() => clearField(setKeywords)}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-pink-400 transition z-10"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* BUTONI KËRKO */}
        <button
          onClick={handleSubmit}
          className="w-full py-2.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-cyan-500/50 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 text-sm hover:from-cyan-400 hover:via-blue-400 hover:to-purple-400"
        >
          <Search className="w-4 h-4" />
          Kërko Punë
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
