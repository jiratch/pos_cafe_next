import type { CafeMenuData } from "@/types/product-type";

export async function getCafeProducts(): Promise<CafeMenuData> {
  const response = await fetch("http://localhost:3000/products");

  if (!response.ok) {
    throw new Error(`Failed to load cafe products: ${response.status}`);
  }

  return response.json();
}
