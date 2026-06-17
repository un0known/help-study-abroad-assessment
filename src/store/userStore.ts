import { create } from "zustand";

interface UserStore {
    users: any[];
    total: number;
    loading: boolean;

    fetchUsers: (
        limit?: number,
        skip?: number,
        search?: string
    ) => Promise<void>;
}

export const useUserStore =
    create<UserStore>((set, get) => ({
        users: [],
        total: 0,
        loading: false,

        fetchUsers: async (
            limit = 10,
            skip = 0,
            search = ""
        ) => {

            if (
                search === "" &&
                skip === 0 &&
                get().users.length > 0
            ) {
                return;
            }

            set({ loading: true });

            const url = search
                ? `https://dummyjson.com/users/search?q=${search}`
                : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;

            const res = await fetch(url);

            const data = await res.json();

            set({
                users: data.users,
                total: data.total,
                loading: false,
            });
        }
    }));