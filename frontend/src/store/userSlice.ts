// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// interface UserState {
//     token?: string | null;
//     email?: string | null;
//     username?: string | null;
// }

// const initialState: UserState = JSON.parse(typeof window !== "undefined" ? (localStorage.getItem("user") || "null") : "null") || { token: null, email: null, username: null };

// const slice = createSlice({
//     name: "user",
//     initialState,
//     reducers: {
//         login(state, action: PayloadAction<UserState>) {
//             const s = { ...action.payload };
//             localStorage.setItem("user", JSON.stringify(s));
//             return s;
//         },
//         logout() {
//             localStorage.removeItem("user");
//             return { token: null, email: null, username: null };
//         }
//     }
// });

// export const { login, logout } = slice.actions;
// export default slice.reducer;
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface UserState {
    email: string | null;
    username: string | null;
    token: string | null;
    isAuthenticated: boolean;
}

const initialState: UserState = {
    email: null,
    username: null,
    token: null,
    isAuthenticated: false,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        // ✅ Acción genérica para setear el usuario completo
        setUser: (
            state,
            action: PayloadAction<{ email: string; username: string; token: string }>
        ) => {
            state.email = action.payload.email;
            state.username = action.payload.username;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },

        // ✅ Acción específica para login
        login: (
            state,
            action: PayloadAction<{ email: string; username: string; token: string }>
        ) => {
            state.email = action.payload.email;
            state.username = action.payload.username;
            state.token = action.payload.token;
            state.isAuthenticated = true;
        },

        // ✅ Acción para logout
        logout: (state) => {
            state.email = null;
            state.username = null;
            state.token = null;
            state.isAuthenticated = false;
        },
    },
});

export const { setUser, login, logout } = userSlice.actions;
export default userSlice.reducer;

