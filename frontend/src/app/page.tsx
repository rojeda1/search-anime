// // // "use client";

// // // import AuthForm from "@/components/AuthForm";

// // // export default function HomePage() {
// // //     return (
// // //         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black p-4 transition-colors">
// // //             <AuthForm />
// // //         </div>
// // //     );
// // // }


// // "use client";

// // import { useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import { useSelector } from "react-redux";
// // import AuthForm from "@/components/AuthForm";
// // import { RootState } from "@/store";

// // export default function HomePage() {
// //     const router = useRouter();
// //     const user = useSelector((state: RootState) => state.user);

// //     useEffect(() => {
// //         // Si el usuario ya está autenticado, redirigimos
// //         if (user?.token) {
// //             router.push("/anime/search");
// //         } else {
// //             // Si hay token guardado localmente (por recarga o cierre)
// //             const savedToken = localStorage.getItem("token");
// //             console.log(savedToken);
// //             if (savedToken) router.push("/anime/search");
// //         }
// //     }, [user, router]);

// //     if (user?.token || localStorage.getItem("token")) {
// //         return (
// //             <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black">
// //                 <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
// //             </div>
// //         );
// //     }

// //     return (
// //         <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black p-4 transition-colors">
// //             <AuthForm />
// //         </div>
// //     );
// // }

// "use client";

// import { useEffect } from "react";
// import { useRouter } from "next/navigation";
// import { useSelector, useDispatch } from "react-redux";
// import AuthForm from "@/components/AuthForm";
// import { RootState } from "@/store";
// import { logout } from "@/store/userSlice";

// export default function HomePage() {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const user = useSelector((state: RootState) => state.user);

//   // Redirigir si ya hay token
// //   useEffect(() => {
// //     const savedToken = localStorage.getItem("token");
// //     if (user?.token || savedToken) {
// //       router.push("/anime/search");
// //     }
// //   }, [user, router]);

//   const handleLogout = () => {
//     dispatch(logout());
//     localStorage.removeItem("token");
//     router.push("/");
//   };

//   // Si el usuario está logueado, mostramos dashboard
//   if (user?.token || localStorage.getItem("token")) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black p-4 transition-colors">
//         <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 w-full max-w-md text-center">
//           <h1 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
//             ¡Bienvenido, {user.username || "Usuario"}!
//           </h1>
//           <p className="text-gray-600 dark:text-gray-300 mb-6">{user.email}</p>

//           <div className="flex flex-col gap-4">
//             <button
//               onClick={() => router.push("/favorites")}
//               className="px-4 py-2 bg-indigo-500 text-white rounded hover:bg-indigo-600 transition"
//             >
//               Mis Favoritos
//             </button>

//             <button
//               onClick={handleLogout}
//               className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
//             >
//               Cerrar Sesión
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Si no está logueado, mostramos el formulario
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-black p-4 transition-colors">
//       <AuthForm />
//     </div>
//   );
// }

// app/page.tsx
"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@/store";
import DashboardLayout from "@/components/DashboardLayout";
import AnimeSearch from "@/components/AnimeSearch";

export default function HomePage() {
    const router = useRouter();
    const user = useSelector((state: RootState) => state.user);

    useEffect(() => {
        const savedToken = localStorage.getItem("token");
        if (!user?.token && !savedToken) {
            router.push("/login"); // redirige al login
        }
    }, [user, router]);

    return (
        <DashboardLayout>
            {/* Contenido principal: Search Anime */}
            <AnimeSearch />
        </DashboardLayout>
    );
}

