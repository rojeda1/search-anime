// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import { useDispatch } from "react-redux";
// import { login } from "@/store/userSlice";
// import { apiRequest } from "@/lib/api";
// import AuthForm from "@/components/AuthForm";

// export default function LoginPage() {
//     const router = useRouter();
//     const dispatch = useDispatch();

//     const handleLogin = async (data: { email: string; password: string }) => {
//         const res = await apiRequest("/auth/login", "POST", data);
//         dispatch(login({ token: res.token, email: res.user.email, username: res.user.username }));
//         router.push("/profile");
//     };

//     return <AuthForm onSubmit={handleLogin} />;
// }

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import AuthForm from "@/components/AuthForm";

export default function LoginPage() {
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

