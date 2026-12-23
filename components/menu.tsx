import { createClient } from "@/lib/supabase/server";
import Products from "./products";

export default async function Menu() {
  const supabase = await createClient();
  const [{ data: products }, { data: categories }] = await Promise.all([
    supabase.from("cafe_products").select("*"),
    supabase.from("categories").select("*"),
  ]);

  return <Products products={products ?? []} categories={categories ?? []} />;
}
