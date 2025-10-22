// components/AnimeSearch.tsx
"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";

export default function AnimeSearch() {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const handleSearch = async () => {
        if (!query) return;
        setLoading(true);
        try {
            const data = await apiRequest(`/anime/search?q=${encodeURIComponent(query)}`);
            setResults(data);
        } catch (error) {
            console.error("Error searching anime:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl mb-4 font-semibold">Buscar Anime</h2>
            <div className="flex mb-6">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Escribe el nombre del anime..."
                    className="border p-2 flex-1 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                    onClick={handleSearch}
                    className="bg-indigo-600 text-white px-4 rounded-r-md hover:bg-indigo-700 transition"
                >
                    {loading ? "Buscando..." : "Buscar"}
                </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {results.map((anime) => (
                    <div
                        key={anime.id}
                        className="bg-white dark:bg-gray-800 shadow rounded p-2 hover:scale-105 transition-transform duration-200"
                    >
                        <img
                            src={anime.coverImage.medium}
                            alt={anime.title.romaji}
                            className="rounded w-full h-40 object-cover"
                        />
                        <p className="text-center mt-2 font-medium text-gray-800 dark:text-gray-200">
                            {anime.title.english || anime.title.romaji}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
