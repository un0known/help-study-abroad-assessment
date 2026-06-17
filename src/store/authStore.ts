import { create } from "zustand";

// interface AuthStore {
//   token: string | null;
//   user: any;

//   setAuth: (
//     token: string,
//     user: any
//   ) => void;

//   logout: () => void;
// }

// export const useAuthStore =
//   create<AuthStore>((set) => ({
//     token: null,

//     user: null,

//     setAuth: (token, user) =>
//       set({
//         token,
//         user,
//       }),

//     logout: () =>
//       set({
//         token: null,
//         user: null,
//       }),
//   }));


interface AuthStore {
  user: any;
  isAuthenticated: boolean;

  setUser: (user: any) => void;
  logout: () => void;
}

export const useAuthStore =
  create<AuthStore>((set) => ({
    user: null,
    isAuthenticated: false,

    setUser: (user) =>
      set({
        user,
        isAuthenticated: true,
      }),

    logout: () =>
      set({
        user: null,
        isAuthenticated: false,
      }),
  }));