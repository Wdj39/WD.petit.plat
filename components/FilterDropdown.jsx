"use client";

import { useState } from "react";

export default function FilterDropdown({ label, items, selected, onSelect }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  // On retire les items déjà sélectionnés, puis on filtre selon la saisie
  const availableItems = items
    .filter((item) => !selected.includes(item))
    .filter((item) => item.includes(search.toLowerCase().trim()));

  return (
    <div className="relative w-64">
      {/* Bouton principal */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center bg-white px-4 py-3 rounded-lg shadow-sm font-medium"
      >
        <span className="capitalize">{label}</span>
        <svg
          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Menu déroulant */}
      {isOpen && (
        <div className="absolute z-20 mt-1 w-full bg-white rounded-lg shadow-lg p-3 max-h-72 overflow-y-auto">
          {/* Champ de recherche interne */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher..."
            className="w-full border border-gray-300 rounded px-3 py-2 mb-2 text-sm outline-none"
          />

          {/* Liste des items */}
          <ul>
            {availableItems.map((item) => (
              <li
                key={item}
                onClick={() => {
                  onSelect(item);
                  setSearch("");
                  setIsOpen(false);
                }}
                className="px-2 py-2 text-sm capitalize cursor-pointer hover:bg-yellow-400 rounded"
              >
                {item}
              </li>
            ))}
            {availableItems.length === 0 && (
              <li className="px-2 py-2 text-sm text-gray-400">Aucun résultat</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}