import Products from "./products";
import { getCafeProducts } from "@/lib/cafe-products";

export default async function Menu() {
  const data = await getCafeProducts();

  return (
    <Products
      products={data?.products ?? []}
      categories={data?.categories ?? []}
      options={data?.options ?? []}
    />
  );
}
