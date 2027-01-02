import { useOrderStore } from "@/app/store/orders-store";
import {  ProductOptionValue } from "@/types/product-type";

type Product = {
  id: string;
  name: string;
  qty: number;
  price: number;
  options?:  Options| null;
};


type Options = {
  sizes: ProductOptionValue | null;
  types: ProductOptionValue | null;
  sweetness: ProductOptionValue | null;
};


export default function CheckoutProduct({ ...props }: Product) {
  const { id, name, qty, options, price } = props;

  const { increaseProductQty, decreaseProductQty } = useOrderStore();

  return (
    <div className="p-4 flex flex-row justify-between rounded-2xl bg-[#FDF1CC] text-black">
      <div>
        <div className="font-semibold flex flex-row gap-2">{name}</div>
        {options && (
          <div className="text-sm text-gray-500 mt-1">
            {options.sizes?.label} · {options.sweetness?.label} · {options.types?.label}
          </div>
        )}

        <div className="font-semibold text-[14px] text-gray-600">
          {price} บาท
        </div>
      </div>
      <div className="flex flex-col items-end">
        <div className="flex flex-row gap-2 items-center mt-1">
          <button
            className="bg-[#6B4E0E] text-white w-6 h-6 flex items-center justify-center rounded-full"
            onClick={() => decreaseProductQty(id)}
          >
            -
          </button>
          <div className="mx-2"> {qty} </div>
          <button
            className="bg-[#6B4E0E] text-white w-6 h-6 flex items-center justify-center rounded-full"
            onClick={() => increaseProductQty(id)}
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
