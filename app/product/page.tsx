import { createClient } from "@/lib/supabase/server";
import { Product } from "../entity/product-entity";
import ProductCard from "@/components/product-card";

async function getProducts(): Promise<Product[]> {
  const supabase = await createClient();

  const { data: products, error } = await supabase
    .from("products")
    .select("*");

  if (error) {
    console.error("Error fetching products:", error);
    return [];
  }

  return products || [];
}
const HomePage: React.FC = async () => {
  const products = await getProducts();

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <h2 className="mb-4 text-3xl font-bold text-zinc-900 md:text-4xl">
          สินค้าขายดี
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-4">
        {products.map((product: Product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            loading={index == 0 ? "eager" : "lazy"}
          />
        ))}
      </div>
    </section>
  );
};

export default HomePage;
