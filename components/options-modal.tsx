"use client";
import { useOrderStore } from "@/app/store/orders-store";
import { useEffect, useState } from "react";
import { ProductOptions } from "@/types/product-type";

type Props = {
  id: number;
  name: string;
  price: number;
  options: ProductOptions | null;
};

export default function OptionModal({
  ...props
}: Props & { onClose: () => void }) {
  const { name, price, options } = props;
  const [selectedSize, setSize] = useState(options?.sizes?.[0]);
  const [selectedSweetness, setSweetness] = useState(options?.sweetness?.[0]);
  const [selectedType, setType] = useState(options?.types?.[0]);
  const [updatePrice, setUpdatePrice] = useState(price);

  useEffect(() => {
    const extraPrice =
      (selectedSize?.extra_price ?? 0) +
      (selectedSweetness?.extra_price ?? 0) +
      (selectedType?.extra_price ?? 0);

    setUpdatePrice(price + extraPrice);
  }, [selectedSize, selectedSweetness, selectedType, price]);

  const { addProduct } = useOrderStore();
  return (
    <>
      <div className="flex flex-col gap-2">
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <div className="text-[16px]">{updatePrice} บาท</div>
        </div>
        <div>
          <div className="text-sm font-semibold">ขนาด</div>
          <div className="flex flex-wrap gap-2">
            {options?.sizes?.map((size) => (
              <button
                key={size.code}
                className={`text-sm px-4 py-2 rounded-xl ${
                  selectedSize === size
                    ? "bg-[#6B4E0E] text-white"
                    : "bg-[#F6D77A] text-black"
                }`}
                onClick={() => setSize(size)}
              >
                {size.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold">ความหวาน</div>
          <div className="flex flex-wrap gap-2">
            {options?.sweetness?.map((sweetness) => (
              <button
                key={sweetness.code}
                className={`text-sm px-4 py-2 rounded-xl ${
                  selectedSweetness === sweetness
                    ? "bg-[#6B4E0E] text-white"
                    : "bg-[#F6D77A] text-black"
                }`}
                onClick={() => setSweetness(sweetness)}
              >
                {sweetness.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold">ประเภท</div>
          <div className="flex flex-wrap gap-2">
            {options?.types?.map((type) => (
              <button
                key={type.code}
                className={`text-sm px-4 py-2 rounded-xl ${
                  selectedType === type
                    ? "bg-[#6B4E0E] text-white"
                    : "bg-[#F6D77A] text-black"
                }`}
                onClick={() => setType(type)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-row gap-2 items-center mt-2">
          <button
            className="font-semibold flex-[1] bg-[#9CC87A] text-white px-4 py-2 rounded-xl"
            onClick={() => {
              props.onClose();
            }}
          >
            ยกเลิก
          </button>
          <button
            className="font-semibold flex-[3] bg-[#2C4520] text-white px-4 py-2 rounded-xl"
            onClick={() => {
              const _id = crypto.randomUUID();
              addProduct({
                id: _id,
                name,
                price,
                qty: 1,
                options: {
                  sizes: selectedSize ?? null,
                  sweetness: selectedSweetness ?? null,
                  types: selectedType ?? null,
                },
              });

              props.onClose();
            }}
          >
            เพิ่มออเดอร์
          </button>
        </div>
      </div>
    </>
  );
}
