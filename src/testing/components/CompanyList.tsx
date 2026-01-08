// src/components/lists/CompanyList.tsx
import React, { useState } from "react";
import { Building2, ChevronDown, ChevronUp } from "lucide-react";
import type { Company } from "../../types";

interface CompanyListProps {
  companies: Company[];
  setFilter: (key: "company", value: string) => void;
  activeCompany: string;
}

const CompanyList: React.FC<CompanyListProps> = ({
  companies,
  setFilter,
  activeCompany,
}) => {
  const [showAll, setShowAll] = useState(false);

  // Validim
  if (!Array.isArray(companies)) {
    return (
      <p className="text-red-400 text-xs">
        Gabim: Të dhënat e kompanive janë të pavlefshme
      </p>
    );
  }

  if (companies.length === 0) {
    return (
      <p className="text-gray-500 text-sm py-2">Asnjë kompani e disponueshme</p>
    );
  }

  // Shfaqim 4 të parat ose të gjitha
  const visibleCompanies = showAll ? companies : companies.slice(0, 4);
  const hasMore = companies.length > 4;

  const handleClick = (name: string) => {
    setFilter("company", activeCompany === name ? "" : name);
  };

  return (
    <div className="space-y-1.5">
      <ul className="space-y-1.5">
        {visibleCompanies.map((company) => {
          const isActive = activeCompany === company.name;

          return (
            <li
              key={company.id}
              onClick={() => handleClick(company.name)}
              className={`
                group flex items-center justify-between px-3 py-2 rounded-lg
                transition-all duration-300 cursor-pointer
                ${
                  isActive
                    ? "bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 font-medium border border-green-500/30"
                    : "text-gray-400 hover:bg-white/5 hover:text-green-300 hover:border-white/10 border border-transparent"
                }
              `}
            >
              <span className="flex items-center text-sm truncate">
                <Building2 className="w-4 h-4 mr-2 text-green-400 flex-shrink-0" />
                {company.name}
              </span>

              {company.count !== undefined && (
                <span className="text-xs opacity-70 ml-2">
                  ({company.count})
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {/* Butoni për më shumë */}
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
              Shiko më shumë ({companies.length - 4} të tjera)
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default CompanyList;
