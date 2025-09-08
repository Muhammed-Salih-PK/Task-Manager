import React, { useState } from "react";

const TodoFilter = ({ setFilter, setSearch, currentFilter }) => {
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (e) => {
    setSearchInput(e.target.value);
    setSearch(e.target.value);
  };

  const filters = ["all", "pending", "in-progress", "completed"];
  const colors = { all: "bg-indigo-100 text-indigo-700", pending: "bg-yellow-100 text-yellow-700", "in-progress": "bg-blue-100 text-blue-700", completed: "bg-green-100 text-green-700" };

  return (
    <section className="bg-white  rounded-xl shadow-md p-6 flex flex-col md:flex-row md:justify-between md:items-center space-y-2 md:space-y-0">
      <div className="flex flex-wrap gap-2">
        {filters.map(f => (
          <button
            key={f}
            className={`px-4 py-2 rounded-full text-sm font-medium ${currentFilter === f ? colors[f] : "bg-gray-100 text-gray-700 hover:bg-gray-200 "}`}
            onClick={() => setFilter(f)}
          >
            {f.replace("-", " ")}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={searchInput}
        onChange={handleSearch}
        placeholder="Search tasks..."
        className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 "
      />
    </section>
  );
};

export default React.memo(TodoFilter);
