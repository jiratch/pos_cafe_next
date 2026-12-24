import { createClient } from "@/lib/supabase/server";
import Products from "./products";

export default async function Menu() {
  const supabase = await createClient();
  const [{ data: products }, { data: categories }, { data: options }] =
    await Promise.all([
      supabase.from("cafe_products").select("*"),
      supabase.from("categories").select("*"),
      supabase.from("options").select("options").maybeSingle(),
    ]);

  return (
    <Products
      products={products ?? []}
      categories={categories ?? []}
      options={options?.options}
    />
  );
}
