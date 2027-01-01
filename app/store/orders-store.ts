"use client";
import { create } from "zustand";

interface OrderStore {
  products: Product[];
  totalPrice: number;
  addProduct: (product: Product) => void;
  increaseProductQty: (productId: string) => void;
  decreaseProductQty: (productId: string) => void;
  clearProducts: () => void;
}

type Product = {
  id: string;
  name: string;
  price: number;
  qty: number;
  options?: Options | null;
};

type Options = {
  size: string;
  sweetness: string;
  type: string;
};

function isSameProduct(a: Product, b: Product) {
  return (
    a.id === b.id &&
    a.name === b.name &&
    a.options?.size === b.options?.size &&
    a.options?.sweetness === b.options?.sweetness &&
    a.options?.type === b.options?.type
  );
}

function calculateTotalPrice(products: Product[]): number {
  return products.reduce((total, product) => total + product.price, 0);
}

export const useOrderStore = create<OrderStore>((set) => ({
  products: [],
  totalPrice: 0,
  addProduct: (newProduct) =>
    set((state) => {
      let matched = false;
      const products = state.products.map((product) => {
        if (isSameProduct(product, newProduct)) {
          matched = true;
          return {
            ...product,
            qty: product.qty + newProduct.qty,
            price: product.price + newProduct.price,
          };
        }
        return product;
      });
      const newProducts = matched ? products : [...products, newProduct];
      const totalPrice = newProducts.reduce(
        (total, product) => total + product.price,
        0,
      );

      return { products: newProducts, totalPrice };
    }),

  increaseProductQty: (productId) =>
    set((state) => {
      const products = state.products.map((product) => {
        if (product.id === productId) {
          return {
            ...product,
            qty: product.qty + 1,
            price: product.price + product.price / product.qty,
          };
        }
        return product;
      });
      const totalPrice = calculateTotalPrice(products);
      return { products, totalPrice };
    }),

  decreaseProductQty: (productId) =>
    set((state) => {
      const products = state.products
        .map((product) => {
          if (product.id === productId) {
            const newQty = product.qty - 1;
            if (newQty <= 0) return null;
            return {
              ...product,
              qty: newQty,
              price: product.price - product.price / product.qty,
            };
          }
          return product;
        })
        .filter((product): product is Product => product !== null);
      const totalPrice = calculateTotalPrice(products);
      return { products, totalPrice };
    }),

  clearProducts: () =>
    set({
      products: [],
      totalPrice: 0,
    }),
}));
