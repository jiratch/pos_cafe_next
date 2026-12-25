"use client";
import Tag from "./tag";
import ProductItem from "./product-item";
import { useEffect, useState } from "react";
import { useModal } from "@/app/store/useModal";
import OptionModal from "./options-modal";
import { useOrderStore } from "@/app/store/orders-store";
import { Product } from "@/types/product-type";
import { useProductStore } from "@/app/store/products-store";

type Categories = {
  name: string;
  id: string;
};

type Options = {
  sizes?: Size[];
  sweetness?: Sweetness[];
  types?: Types[];
};

type Size = {
  code: string;
  label: string;
  extraPrice: number;
};

type Sweetness = {
  code: string;
  label: string;
  extraPrice: number;
};

type Types = {
  code: string;
  label: string;
  extraPrice: number;
};

type Props = {
  products: Product[];
  categories: Categories[];
  options?: Options;
};

export default function Products({ products, categories, options }: Props) {
  const [selectedCat, setSelectedCat] = useState("");
  const { open, close } = useModal();
  const { addProduct } = useOrderStore();
  const { setProducts, productStore } = useProductStore();

  useEffect(() => {
    setProducts(products);
  }, [products, setProducts]);

  useEffect(() => {
    setSelectedCat("");
  }, [productStore]);

  const openOptionModal = (
    product: Product,
    filteredOptions: Options | null,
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
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
    });
  };

  const items = categories
    .filter((cat) => selectedCat === "" || cat.id === selectedCat)
    .filter((cat) => productStore.some((p) => p.category_id === cat.id));

  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex flex-row gap-2 pl-6 pt-6">
          {[{ id: "", name: "ทั้งหมด" }, ...categories].map((cat, index) => {
            return (
              productStore.some(
                (p) => p.category_id === cat.id || cat.id === "",
              ) && (
                <button onClick={() => setSelectedCat(cat.id)} key={index}>
                  <Tag
                    key={index}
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
              {productStore.some((p) => p.category_id === cat.id) && (
                <p>{cat.name}</p>
              )}
              <div className="flex flex-row gap-4 flex-wrap">
                {productStore
                  .filter((product) => product.category_id === cat.id)
                  .map((product) => {
                    const filteredType = options?.types?.filter(
                      (type) =>
                        !(product.disabled_type ?? []).includes(type.code),
                    );
                    const filteredOptions =
                      product.option_id == "1"
                        ? { ...options, types: filteredType }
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
