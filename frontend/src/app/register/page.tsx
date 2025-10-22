// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { apiRequest } from "@/lib/api";
// import AuthForm from "@/components/AuthForm";
// import { useDispatch } from "react-redux";
// import { setUser } from "@/store/userSlice";

// export default function RegisterPage() {
//     const router = useRouter();
//     const dispatch = useDispatch();
//     const [error, setError] = useState<string | null>(null);

//     const handleRegister = async (data: { username: string; email: string; password: string }) => {
//         try {
//             // Llamamos al endpoint del backend
//             const res = await apiRequest("/auth/register", "POST", data);

//             // Guardamos el usuario en Redux
//             dispatch(setUser(res.user));

//             // Guardamos el token en localStorage
//             localStorage.setItem("token", res.token);

//             // Redirigimos a la búsqueda
//             router.push("/anime/search");
//         } catch (err: any) {
//             console.error("Register error:", err);
//             setError(err.message || "Registration failed");
//         }
//     };

//     return (
//         <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
//             <AuthForm mode="register" onSubmit={handleRegister} />
//             {error && <p className="text-red-600 mt-4">{error}</p>}
//         </div>
//     );
// }

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import AuthForm from "@/components/AuthForm";

export default function RegisterPage() {
    const router = useRouter();
    const user = useSelector((state: RootState) => state.user);

    useEffect(() => {
        // Redirigir si ya hay token
        if (user.token || localStorage.getItem("token")) {
            router.push("/anime/search");
        }
    }, [user, router]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-4">
            <AuthForm />
        </div>
    );
}
