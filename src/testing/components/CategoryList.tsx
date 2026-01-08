// src/components/lists/CategoryList.tsx
import React, { useState, useMemo } from "react";
import type { JobOffer } from "../../types";
import { ChevronDown, ChevronUp } from "lucide-react";

interface CategoryListProps {
  jobOffers: JobOffer[];
  setFilter: (key: "category", value: string) => void;
  activeCategory: string;
}

const CategoryList: React.FC<CategoryListProps> = ({
  jobOffers,
  setFilter,
  activeCategory,
}) => {
  const [showAll, setShowAll] = useState(false);

  // Build category list dynamically from jobOffers
  const categories = useMemo(() => {
    const map: Record<string, number> = {};
    jobOffers.forEach((job) => {
      if (job.category) {
        map[job.category] = (map[job.category] || 0) + 1;
      }
    });
    return Object.entries(map).map(([name, count], index) => ({
      id: index,
      name,
      count,
    }));
  }, [jobOffers]);

  if (categories.length === 0) {
    return <p className="text-gray-500 text-sm py-2">Asnjë kategori e disponueshme</p>;
  }

  const visibleCategories = showAll ? categories : categories.slice(0, 4);
  const hasMore = categories.length > 4;

  const handleClick = (name: string) => {
    setFilter("category", activeCategory === name ? "" : name);
  };

  return (
    <div className="space-y-1.5">
      <ul className="space-y-1.5">
        {visibleCategories.map((cat) => {
          const isActive = activeCategory === cat.name;
          return (
            <li
              key={cat.id}
              onClick={() => handleClick(cat.name)}
              className={`group flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-300 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 font-medium border border-cyan-500/30"
                  : "text-gray-400 hover:bg-white/5 hover:text-cyan-300 hover:border-white/10 border border-transparent"
              }`}
            >
              <span className="text-sm truncate">{cat.name}</span>
              {cat.count !== undefined && (
                <span className="text-xs opacity-70 ml-2">({cat.count})</span>
              )}
            </li>
          );
        })}
      </ul>

      {hasMore && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="w-full mt-2 flex items-center justify-center gap-2 py-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:bg-white/5 rounded-lg"
        >
          {showAll ? (
            <>
              <ChevronUp className="w-4 h-4" />
              Shiko më pak
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4" />
              Shiko më shumë ({categories.length - 4} të tjera)
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default CategoryList;
