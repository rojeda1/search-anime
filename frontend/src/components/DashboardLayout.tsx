// // components/DashboardLayout.tsx
// "use client";

// import { ReactNode } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { RootState } from "@/store";
// import { useRouter } from "next/navigation";
// import { logout } from "@/store/userSlice";

// interface Props {
//   children: ReactNode;
// }

// export default function DashboardLayout({ children }: Props) {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const user = useSelector((state: RootState) => state.user);

//   const handleLogout = () => {
//     dispatch(logout());
//     localStorage.removeItem("token");
//     router.push("/");
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
//       {/* Sidebar */}
//       <aside className="w-64 bg-white dark:bg-gray-800 shadow-md flex flex-col">
//         <div className="p-6 text-center border-b dark:border-gray-700">
//           <div className="w-16 h-16 mx-auto rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-xl">
//             {user.username?.charAt(0).toUpperCase()}
//           </div>
//           <p className="mt-2 text-gray-800 dark:text-gray-200 font-semibold">{user.username}</p>
//           <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</p>
//         </div>
//         <nav className="flex-1 flex flex-col mt-6">
//           <button
//             onClick={() => router.push("/anime/search")}
//             className="px-6 py-3 text-left hover:bg-indigo-100 dark:hover:bg-gray-700 transition"
//           >
//             Buscar Anime
//           </button>
//           <button
//             onClick={() => router.push("/favorites")}
//             className="px-6 py-3 text-left hover:bg-indigo-100 dark:hover:bg-gray-700 transition"
//           >
//             Mis Favoritos
//           </button>
//           <button
//             onClick={handleLogout}
//             className="mt-auto px-6 py-3 text-left text-red-500 hover:bg-red-100 dark:hover:bg-red-700 transition"
//           >
//             Cerrar Sesión
//           </button>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 p-6 overflow-auto">{children}</main>
//     </div>
//   );
// }

// components/DashboardLayout.tsx
"use client";

import { ReactNode, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { logout } from "@/store/userSlice";
import { useRouter } from "next/navigation";
import { MdLogout, MdSearch, MdFavorite } from "react-icons/md";
import Link from "next/link";

interface Props {
    children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {
    const user = useSelector((state: RootState) => state.user);
    const dispatch = useDispatch();
    const router = useRouter();

    const [sidebarOpen, setSidebarOpen] = useState(true);

    const handleLogout = () => {
        localStorage.removeItem("token");
        dispatch(logout());
        router.push("/login");
    };

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            {/* Sidebar */}
            <aside
                className={`${sidebarOpen ? "w-64" : "w-16"
                    } bg-white dark:bg-gray-800 shadow-md transition-width duration-300 flex flex-col`}
            >
                {/* Profile Section */}
                <div className="flex flex-col items-center p-4 border-b border-gray-200 dark:border-gray-700">
                    {user.token && (
                        <>
                            <div className="w-16 h-16 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xl font-bold">
                                {user.username?.charAt(0).toUpperCase()}
                            </div>
                            <p className="mt-2 font-semibold text-gray-800 dark:text-gray-200 text-center">
                                {user.username}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                                {user.email}
                            </p>
                        </>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 p-4 space-y-2">
                    <Link
                        href="/anime/search"
                        className="flex items-center gap-2 p-2 rounded hover:bg-indigo-100 dark:hover:bg-gray-700 transition"
                    >
                        <MdSearch size={20} /> <span className={`${!sidebarOpen && "hidden"}`}>Buscar Anime</span>
                    </Link>
                    <Link
                        href="/favorites"
                        className="flex items-center gap-2 p-2 rounded hover:bg-indigo-100 dark:hover:bg-gray-700 transition"
                    >
                        <MdFavorite size={20} /> <span className={`${!sidebarOpen && "hidden"}`}>Favoritos</span>
                    </Link>
                </nav>

                {/* Logout */}
                <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full p-2 rounded hover:bg-red-100 dark:hover:bg-red-700 transition text-red-600 dark:text-red-400"
                    >
                        <MdLogout size={20} /> <span className={`${!sidebarOpen && "hidden"}`}>Cerrar sesión</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">{children}</main>
        </div>
    );
}

