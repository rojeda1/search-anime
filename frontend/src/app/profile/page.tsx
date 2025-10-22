"use client";

import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { RootState } from "@/store";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.user);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // URL del backend (viene del docker-compose)
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api";
  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user?.token) {
        router.push("/login");
        return;
      }

      try {
        const response = await axios.get(`${API_URL}/favorites`, {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        });

        setFavorites(response.data?.favorites || []);
      } catch (error) {
        console.error("Error fetching favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [user, router, API_URL]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600">
        Cargando tus favoritos...
      </div>
    );
  }
  console.log('Viene aca?');
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-2xl p-6">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          Perfil de {user?.name || "Usuario"}
        </h1>
        <p className="text-gray-500 mb-6">Email: {user?.email}</p>

        <h2 className="text-2xl font-semibold mb-3 text-gray-700">Tus favoritos</h2>
        {favorites.length === 0 ? (
          <p className="text-gray-500">No tienes animes favoritos aún.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {favorites.map((anime) => (
              <div
                key={anime.id}
                className="bg-gray-50 rounded-xl shadow hover:shadow-lg transition p-3 text-center"
              >
                <img
                  src={anime.coverImage}
                  alt={anime.title}
                  className="rounded-lg mx-auto mb-2"
                />
                <p className="text-sm font-medium text-gray-700">{anime.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
