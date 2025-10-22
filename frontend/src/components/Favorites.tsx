// components/Favorites.tsx
"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

export default function Favorites() {
    const [favorites, setFavorites] = useState<any[]>([]);
    const user = useSelector((state: RootState) => state.user);

    useEffect(() => {
        const fetchFavorites = async () => {
            if (!user.token) return;
            try {
                const data = await apiRequest("/favorites", "GET", undefined, user.token);
                setFavorites(data);
            } catch (error) {
                console.error("Error fetching favorites:", error);
            }
        };

        fetchFavorites();
    }, [user.token]);

    if (!favorites.length) {
        return <p className="p-6 text-gray-500">No tienes favoritos aún.</p>;
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl mb-4 font-semibold">Mis Favoritos</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {favorites.map((anime) => (
                    <div
                        key={anime.animeId}
                        className="bg-white dark:bg-gray-800 shadow rounded p-2 hover:scale-105 transition-transform duration-200"
                    >
                        <img
                            src={anime.animeCoverImage}
                            alt={anime.animeTitle}
                            className="rounded w-full h-40 object-cover"
                        />
                        <p className="text-center mt-2 font-medium text-gray-800 dark:text-gray-200">
                            {anime.animeTitle}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
