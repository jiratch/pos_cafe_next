"use client";
import Tag from "./tag";
import ProductItem from "./product-item";
import { useEffect, useState } from "react";
import { useModal } from "@/app/store/useModal";
import OptionModal from "./options-modal";
import { useOrderStore } from "@/app/store/orders-store";
import {
  CafeOption,
  Category,
  Product,
  ProductOptions,
} from "@/types/product-type";
import { useProductStore } from "@/app/store/products-store";

type Props = {
  products: Product[];
  categories: Category[];
  options: CafeOption[];
};

export default function Products({ products, categories, options }: Props) {
  const [selectedCat, setSelectedCat] = useState<number | null>(null);
  const [storeInitialized, setStoreInitialized] = useState(false);
  const { open, close } = useModal();
  const { addProduct } = useOrderStore();
  const setProducts = useProductStore((state) => state.setProducts);
  const productStore = useProductStore((state) => state.productStore);

  useEffect(() => {
    setProducts(products);
    setStoreInitialized(true);
  }, [products, setProducts]);

  const visibleProducts = storeInitialized ? productStore : products;

  const openOptionModal = (
    product: Product,
    filteredOptions: ProductOptions | null,
  ) => {
    open(
      <OptionModal
        key={product.id}
        id={product.id}
        name={product.name}
        price={product.price}
        options={filteredOptions}
        onClose={close}
      />,
    );
  };

  const addProductToOrder = (product: Product) => {
    addProduct({
      id: String(product.id),
      name: product.name,
      price: product.price,
      qty: 1,
    });
  };

  const items = categories
    .filter((cat) => selectedCat === null || cat.id === selectedCat)
    .filter((cat) => visibleProducts.some((p) => p.category_id === cat.id));

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-row gap-2 pl-6 pt-6">
          {[{ id: null, name: "ทั้งหมด" }, ...categories].map((cat) => {
            return (
              visibleProducts.some(
                (p) => p.category_id === cat.id || cat.id === null,
              ) && (
                <button
                  onClick={() => setSelectedCat(cat.id)}
                  key={cat.id ?? "all"}
                >
                  <Tag
                    label={cat.name}
                    fontSize={16}
                    color={selectedCat === cat.id ? "#6B4E0E" : "#F6D77A"}
                    textColor={selectedCat === cat.id ? "#F6D77A" : "#6B4E0E"}
                  />
                </button>
              )
            );
          })}
        </div>
        {items.length == 0 ? (
          <p className="text-center text-gray-500">ไม่พบรายการสินค้า</p>
        ) : (
          items.map((cat) => (
            <div key={cat.id} className="flex flex-col gap-2 px-6">
              {visibleProducts.some((p) => p.category_id === cat.id) && (
                <p>{cat.name}</p>
              )}
              <div className="flex flex-row gap-4 flex-wrap">
                {visibleProducts
                  .filter((product) => product.category_id === cat.id)
                  .map((product) => {
                    const productOptions = options.find(
                      (option) => option.id === product.option_id,
                    )?.options;
                    const filteredType = productOptions?.types.filter(
                      (type) =>
                        !product.disabled_type.includes(type.code),
                    );
                    const filteredOptions = productOptions
                      ? { ...productOptions, types: filteredType ?? [] }
                      : null;

                    return (
                      <button
                        key={product.id}
                        onClick={
                          filteredOptions != null
                            ? () => openOptionModal(product, filteredOptions)
                            : () => addProductToOrder(product)
                        }
                      >
                        <ProductItem
                          key={product.id}
                          img={product.image}
                          name={product.name}
                          price={product.price}
                        />
                      </button>
                    );
                  })}
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
}
