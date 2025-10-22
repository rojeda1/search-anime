"use client";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "@/store/store";

// export const metadata = {
//     title: "Anime Search",
//     description: "Search and manage your favorite animes"
// };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <Provider store={store}>
                    <div className="min-h-screen bg-gray-100">{children}</div>
                </Provider>
            </body>
        </html>
    );
}
