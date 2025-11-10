"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
const data = [
  // Services
  {
    id: 1,
    name: "Electronic Repair",
    category: "service",
    slug: "electronic-repair",
  },
  {
    id: 2,
    name: "Cash Counting Machine",
    category: "service",
    slug: "cash-counting-machine",
  },
  {
    id: 3,
    name: "Computer & Laptop Repair",
    category: "service",
    slug: "computer-repair",
  },
  {
    id: 4,
    name: "Custom PC Build",
    category: "service",
    slug: "custom-pc-build",
  },
  {
    id: 5,
    name: "Printer Repair",
    category: "service",
    slug: "printer-repair",
  },
  {
    id: 6,
    name: "Photocopier Rental",
    category: "service",
    slug: "photocopier-rental",
  },

  // Products
  { id: 7, name: "Printer", category: "product", slug: "printer" },
  { id: 8, name: "Photocopier", category: "product", slug: "photocopier" },
  { id: 9, name: "Toners & Inks", category: "product", slug: "toners-inks" },
  {
    id: 10,
    name: "Laptop",
    category: "product",
    slug: "laptop",
  },
  {
    id: 11,
    name: "Scanners",
    category: "product",
    slug: "scanners",
  },
  {
    id: 12,
    name: "Routers & Switches",
    category: "product",
    slug: "routers-switches",
  },
  {
    id: 13,
    name: "Hard Disk, RAM & Graphics Card",
    category: "product",
    slug: "hard-disk",
  },
  {
    id: 14,
    name: "Computer Accessories",
    category: "product",
    slug: "computer-accessories",
  },
  {
    id: 15,
    name: "Money Counting Machine",
    category: "product",
    slug: "money-counter",
  },
  {
    id: 16,
    name: "Keyboard & Mouse",
    category: "product",
    slug: "keyboard-mice",
  },
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const match = data.find(
      (item) => item.name.toLowerCase() === query.trim().toLowerCase()
    );
    if (match) {
      router.push(
        `/${match.category === "product" ? "products" : "services"}/${
          match.slug
        }`
      );
    } else {
      alert("No matching product/service found");
    }
  };

  const handleChange = (value: string) => {
    setQuery(value);
    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }
    const filtered = data.filter((item) =>
      item.name.toLowerCase().includes(value.toLowerCase())
    );
    setSuggestions(filtered);
  };

  const handleSelect = (item: (typeof data)[0]) => {
    setQuery(item.name);
    setSuggestions([]);
    router.push(
      `/${item.category === "product" ? "products" : "services"}/${item.slug}`
    );
  };

  return (
    <div className="relative w-full max-w-sm mx-auto">
      <form
        onSubmit={handleSearch}
        className="flex items-center bg-white rounded-full shadow-md overflow-hidden border border-gray-200"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Search products or services..."
          className="flex-grow px-4 py-1.5 text-sm text-gray-700 focus:outline-none"
        />
        <button
          type="submit"
          className="px-5 py-1.5 bg-[#167cb8] text-white text-sm font-medium hover:bg-[#125f8a] transition"
        >
          Search
        </button>
      </form>

      {suggestions.length > 0 && (
        <ul className="absolute top-full left-0 w-full bg-white border border-gray-200 rounded-lg mt-2 shadow-lg max-h-60 overflow-y-auto z-50">
          {suggestions.map((item) => (
            <li
              key={item.id}
              onClick={() => handleSelect(item)}
              className="px-4 py-1.5 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer flex justify-between"
            >
              {item.name}
              <span className="text-xs text-gray-500 italic">
                {item.category}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
