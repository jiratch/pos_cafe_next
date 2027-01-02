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

export interface ProductOptionValue {
  code: string;
  label: string;
  extra_price: number;
}

type Options = {
  sizes: ProductOptionValue | null;
  types: ProductOptionValue | null;
  sweetness: ProductOptionValue | null;
};

function isSameProduct(a: Product, b: Product) {
  return (
    a.id === b.id &&
    a.name === b.name &&
    a.options?.sizes?.code === b.options?.sizes?.code &&
    a.options?.sweetness?.code === b.options?.sweetness?.code &&
    a.options?.types?.code === b.options?.types?.code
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
      const extraPrice =
        (newProduct.options?.sizes?.extra_price ?? 0) +
        (newProduct.options?.sweetness?.extra_price ?? 0) +
        (newProduct.options?.types?.extra_price ?? 0);

      const addedPrice = (newProduct.price + extraPrice) * newProduct.qty;

      let matched = false;
      const products = state.products.map((product) => {
        if (isSameProduct(product, newProduct)) {
          matched = true;
          return {
            ...product,
            qty: product.qty + newProduct.qty,
            price: product.price + addedPrice,
          };
        }
        return product;
      });
      const newProducts = matched
        ? products
        : [...products, { ...newProduct, price: addedPrice }];

      return {
        products: newProducts,
        totalPrice: newProducts.reduce(
          (total, product) => total + product.price,
          0,
        ),
      };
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
