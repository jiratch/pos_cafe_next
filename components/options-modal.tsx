"use client";
import { useOrderStore } from "@/app/store/orders-store";
import { useState } from "react";

type Props = {
  id: string;
  name: string;
  price: number;
  options: Options | null;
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

export default function OptionModal({
  ...props
}: Props & { onClose: () => void }) {
  const { id, name, price, options } = props;
  const [selectedSize, setSize] = useState(options?.sizes?.[0]);
  const [selectedSweetness, setSweetness] = useState(options?.sweetness?.[0]);
  const [selectedType, setType] = useState(options?.types?.[0]);

  const { addProduct } = useOrderStore();
  return (
    <>
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="text-lg font-bold">{name}</h3>
          <p className="text-xl">฿{price.toFixed(2)}</p>
        </div>
        <div>
          <h4 className="font-semibold">ขนาด</h4>
          <div className="flex flex-wrap gap-2">
            {options?.sizes?.map((size) => (
              <button
                key={size.code}
                className={`px-4 py-2 rounded-xl ${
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
          <h4 className="font-semibold">Sweetness</h4>
          <div className="flex flex-wrap gap-2">
            {options?.sweetness?.map((sweetness) => (
              <button
                key={sweetness.code}
                className={`px-4 py-2 rounded-xl ${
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
          <h4 className="font-semibold">Type</h4>
          <div className="flex flex-wrap gap-2">
            {options?.types?.map((type) => (
              <button
                key={type.code}
                className={`px-4 py-2 rounded-xl ${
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
        <div className="flex justify-between items-center mt-2">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => {
              props.onClose();
            }}
          >
            ยกเลิก
          </button>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded"
            onClick={() => {
              addProduct({
                id,
                name,
                price,
                qty: 1,
                options: {
                  size: selectedSize?.label ?? "",
                  sweetness: selectedSweetness?.label ?? "",
                  type: selectedType?.label ?? "",
                },
              });

              props.onClose();
            }}
          >
            เพิ่มลงในออเดอร์
          </button>
        </div>
      </div>
    </>
  );
}
