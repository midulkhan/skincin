import { SearchIcon } from "lucide-react";
import React from "react";

function Search() {
  return (
    <div className="Search w-1/4 bg-white border-2 border-pink-100 rounded-full flex items-center justify-between px-5 py-3">
      <input
        type="text"
        placeholder="Search product"
        className="flex-1 text-sm text-black outline-none focus:border-transparent focus:ring-0 focus:outline-none"
      />
      <SearchIcon size={16} className="text-neutral-500" />
    </div>
  );
}

export default Search;
