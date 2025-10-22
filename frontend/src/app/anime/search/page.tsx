// // "use client";

// // import { useState } from "react";
// // import { apiRequest } from "@/lib/api";

// // export default function AnimeSearch() {
// //     const [query, setQuery] = useState("");
// //     const [results, setResults] = useState<any[]>([]);

// //     const handleSearch = async () => {
// //         if (!query) return;
// //         const data = await apiRequest(`/anime/search?q=${encodeURIComponent(query)}`);
// //         setResults(data);
// //     };

// //     return (
// //         <div className="p-6">
// //             <h2 className="text-2xl mb-4 font-semibold">Search Anime</h2>
// //             <div className="flex mb-4">
// //                 <input
// //                     type="text"
// //                     value={query}
// //                     onChange={(e) => setQuery(e.target.value)}
// //                     placeholder="Type an anime name..."
// //                     className="border p-2 flex-1 rounded-l"
// //                 />
// //                 <button
// //                     onClick={handleSearch}
// //                     className="bg-blue-600 text-white px-4 rounded-r"
// //                 >
// //                     Search
// //                 </button>
// //             </div>

// //             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
// //                 {results.map((anime) => (
// //                     <div
// //                         key={anime.id}
// //                         className="bg-white shadow rounded p-2 hover:scale-105 transition"
// //                     >
// //                         <img
// //                             src={anime.coverImage.medium}
// //                             alt={anime.title.romaji}
// //                             className="rounded"
// //                         />
// //                         <p className="text-center mt-2 font-medium">
// //                             {anime.title.english || anime.title.romaji}
// //                         </p>
// //                     </div>
// //                 ))}
// //             </div>
// //         </div>
// //     );
// // }

// // app/anime/search/page.tsx
// "use client";

// import AnimeSearch from "@/components/AnimeSearch";
// import DashboardLayout from "@/components/DashboardLayout";

// export default function AnimeSearchPage() {
//   return (
//     <DashboardLayout>
//       <AnimeSearch />
//     </DashboardLayout>
//   );
// }

"use client";

import AnimeSearch from "@/components/AnimeSearch";
import DashboardLayout from "@/components/DashboardLayout";

export default function AnimeSearchPage() {
  return (
    <DashboardLayout>
      <AnimeSearch />
    </DashboardLayout>
  );
}

