import { create } from "zustand";

interface ProductStore {
  products: any[];
  categories: any[];
  total: number;
  loading: boolean;

  fetchProducts: (
    limit?: number,
    skip?: number,
    search?: string,
    category?: string
  ) => Promise<void>;
  fetchCategories: () => Promise<void>;
}

export const useProductStore =
  create<ProductStore>((set, get) => ({
    products: [],
    categories: [],
    total: 0,
    loading: false,

    fetchCategories: async () => {
      const res = await fetch(
        "https://dummyjson.com/products/categories"
      );

      const data = await res.json();

      set({
        categories: data,
      });
    },



    fetchProducts: async (
      limit = 10,
      skip = 0,
      search = "",
      category = ""
    ) => {

      if (
        search === "" &&
        category === "" &&
        skip === 0 &&
        get().products.length > 0
      ) {
        return;
      }

      set({ loading: true });

      let url = "";

      if (category) {
        url =
          `https://dummyjson.com/products/category/${category}`;
      } else if (search) {
        url =
          `https://dummyjson.com/products/search?q=${search}`;
      } else {
        url =
          `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }

      const res = await fetch(url);

      const data = await res.json();

      set({
        products: data.products,
        total: data.total,
        loading: false,
      });
    },
  }));