import React, { useState } from "react";
import { products } from "./data/products";

function App() {
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);

  const categories = ["Burger", "Shawarma", "Pizza", "Beaf Roll"];

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  // FINAL FILTER LOGIC
  const filteredProducts = products.filter((p) => {
    const matchCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(p.category);

    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div className="flex p-4 gap-4 h-screen bg-amber-200">
      {/* Sidebar */}
      <div className="w-1/4 bg-white p-4 rounded-xl shadow-lg">
        <h2 className="font-bold mb-3">Categories</h2>

        {categories.map((cat) => (
          <div key={cat} className="flex items-center gap-2 mb-1">
            <input
              type="checkbox"
              checked={selectedCategories.includes(cat)}
              onChange={() => toggleCategory(cat)}
            />
            <label>{cat}</label>
          </div>
        ))}
      </div>

      {/* Products */}
      <div className="w-3/4 bg-green-300 p-4 rounded-xl overflow-auto">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full bg-white mb-4 px-4 py-2 rounded-md"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredProducts.length === 0 ? (
          <p className="text-center font-semibold">No products found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((p) => (
              <div key={p.id} className="bg-white p-3 rounded shadow">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-32 object-cover rounded"
                />
                <h3 className="font-semibold mt-2">{p.title}</h3>
                <p>{p.category}</p>
                <p className="font-bold">${p.price}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
