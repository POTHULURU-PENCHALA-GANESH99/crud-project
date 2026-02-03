import React from "react";
import { Search, X } from "lucide-react";

function SearchBar({ value, onchange, onClear, itemsPerpage, onItemsPerpageChange, currentPage, totalUsers }) {
  return (
    <div className="bg-gray-900 rounded-lg shadow-lg p-4 border border-gray-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">

      {/* 🔍 Search Input */}
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
        />

        <input
          type="text"
          placeholder="Search by name, email phone or status...."
          value={value}
          onChange={(e) => onchange(e.target.value)}
          className="w-full pl-10 pr-10 py-2.5 bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
        />

        {/* ❌ Clear Button (conditional in video) */}
        {value && (
          <button 
            onClick={onClear}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white hover:bg-gray-700 p-1 rounded-full transition-all">
            <X size={16} />
          </button>
        )}
      </div>

      {/* 📄 Rows info & Rows per page */}
      <div className="flex items-center gap-4">
        <span className="text-sm text-gray-400">
          Showing 1 to {itemsPerpage} of {totalUsers} Users
        </span>

        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-400">Rows</label>
          <select 
            value={itemsPerpage}
            onChange={onItemsPerpageChange}
            className="px-3 py-1.5 bg-gray-800 border border-gray-700 text-white rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-sm">
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="25">25</option>
            <option value="50">50</option>
          </select>
        </div>
      </div>

    </div>
  );
}

export default SearchBar;
