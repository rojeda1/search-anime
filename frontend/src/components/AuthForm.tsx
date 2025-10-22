// "use client";

// import { useState } from "react";

// interface Props {
//     mode: "login" | "register";
//     onSubmit: (data: any) => Promise<void>;
// }

// export default function AuthForm({ mode, onSubmit }: Props) {
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [username, setUsername] = useState("");

//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         const data = mode === "register" ? { email, password, username } : { email, password };
//         onSubmit(data);
//     };

//     return (
//         <form
//             onSubmit={handleSubmit}
//             className="max-w-sm mx-auto mt-16 bg-white p-6 rounded shadow space-y-4"
//         >
//             <h2 className="text-2xl font-semibold text-center">
//                 {mode === "login" ? "Login" : "Register"}
//             </h2>
//             {mode === "register" && (
//                 <input
//                     type="text"
//                     placeholder="Username"
//                     value={username}
//                     onChange={(e) => setUsername(e.target.value)}
//                     className="border w-full p-2 rounded"
//                 />
//             )}
//             <input
//                 type="email"
//                 placeholder="Email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="border w-full p-2 rounded"
//             />
//             <input
//                 type="password"
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="border w-full p-2 rounded"
//             />
//             <button
//                 type="submit"
//                 className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
//             >
//                 {mode === "login" ? "Login" : "Register"}
//             </button>
//         </form>
//     );
// }

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { login } from "@/store/userSlice";
import { apiRequest } from "@/lib/api";
import { motion } from "framer-motion";

export default function AuthForm() {
    const router = useRouter();
    const dispatch = useDispatch();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [username, setUsername] = useState("");
    const [isRegister, setIsRegister] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const endpoint = isRegister ? "/auth/register" : "/auth/login";
            const data = isRegister
                ? { username, email, password }
                : { email, password };
            const res = await apiRequest(endpoint, "POST", data);
            dispatch(login({ email: res.email, token: res.token, username: res.username }));
            
            localStorage.setItem("token", res.token);
            router.push("/anime/search");
        } catch (err: any) {
            alert(err.response?.data?.error || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="w-full max-w-md bg-white/90 dark:bg-gray-900/90 backdrop-blur-md shadow-2xl rounded-3xl px-8 py-10 text-center border border-gray-200 dark:border-gray-700 transition-all"
        >
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
                {isRegister ? "Crea tu cuenta" : "Bienvenido de nuevo"}
            </h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
                {isRegister
                    ? "Regístrate para descubrir y guardar tus animes favoritos."
                    : "Inicia sesión para continuar tu aventura otaku."}
            </p>

            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                }}
                className="flex flex-col gap-3"
            >
                {isRegister && (
                    <input
                        type="text"
                        placeholder="Nombre de usuario"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                    />
                )}
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className={`mt-4 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 dark:hover:bg-indigo-500 transition-all ${loading ? "opacity-60 cursor-not-allowed" : ""
                        }`}
                >
                    {loading
                        ? "Cargando..."
                        : isRegister
                            ? "Registrarse"
                            : "Iniciar sesión"}
                </button>
            </form>

            <div className="mt-6">
                <button
                    onClick={() => setIsRegister(!isRegister)}
                    className="text-sm text-indigo-700 dark:text-indigo-400 hover:text-indigo-900 dark:hover:text-indigo-300 underline transition-colors"
                >
                    {isRegister
                        ? "¿Ya tienes una cuenta? Inicia sesión"
                        : "¿No tienes cuenta? Regístrate"}
                </button>
            </div>
        </motion.div>
    );
}
