"use client";
import { Product } from "@/types/product-type";
import { create } from "zustand";

interface ProductStore {
  productStore: Product[];
  initialProducts: Product[];
  setProducts: (products: Product[]) => void;
  onSearch: (searchTerm: string) => void;
}

export const useProductStore = create<ProductStore>((set) => ({
  productStore: [],
  initialProducts: [],
  setProducts: (products) =>
    set({ productStore: products, initialProducts: products }),
  onSearch: (searchTerm) => {
    const search = searchTerm.toLowerCase();

    if (search === "") {
      set((state) => ({
        productStore: state.initialProducts,
      }));
      return;
    }

    set((state) => ({
      productStore: state.initialProducts.filter(
        (product) =>
          product.name.toLowerCase().includes(search) ||
          String(product.category_id) === searchTerm ||
          product.tags?.some((tag) => tag.toLowerCase().includes(search)),
      ),
    }));
  },
}));
