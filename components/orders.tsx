"use client";
import { useOrderStore } from "@/app/store/orders-store";
import Image from "next/image";
import CheckoutProduct from "./checkout-product";
import { TrashIcon } from "lucide-react";

export default function Orders() {
  const { products, totalPrice } = useOrderStore();
  const { clearProducts } = useOrderStore();

  return (
    <div className="flex h-full min-h-0 flex-col border">
      <div className="min-h-0 flex-1 overflow-y-auto p-6">
        <div className="flex flex-row justify-between">
          <div className="shrink-0 text-lg font-bold">ออเดอร์</div>
          {products.length > 0 && (
            <button
              onClick={() => {
                clearProducts();
              }}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-[#FDF1CC] text-[#6B4E0E]"
            >
              <TrashIcon size={18} />
            </button>
          )}
        </div>

        {products.length > 0 ? (
          <div className="flex flex-col gap-2 mt">
            <div className="mt-2">{products.length} รายการ</div>
            {products.map((product, index) => (
              <div key={index} className="mt-2">
                <CheckoutProduct
                  id={product.id}
                  name={product.name}
                  qty={product.qty}
                  options={product.options}
                  price={product.price}
                />
              </div>
            ))}
          </div>
        ) : (
          <EmptyOrderComponent />
        )}
      </div>

      <div className="shrink-0 flex flex-col border-t p-4">
        <div className="flex flex-row justify-between">
          <div className="mb-2 font-semibold">ยอดรวม</div>
          <div className="font-bold">{totalPrice} บาท</div>
        </div>
        <button
          onClick={() => {
            alert("ชำระเงินเรียบร้อย");
          }}
          disabled={totalPrice === 0.0}
          className={`text-[16px] font-bold px-4 py-2 rounded-xl  h-12 rounded-2xl text-white font-semibold ${totalPrice === 0.0 ? "bg-[#9CC87A]" : "bg-[#4F7A35]"}`}
        >
          ชำระเงิน
        </button>
      </div>
    </div>
  );
}

function EmptyOrderComponent() {
  return (
    <>
      <div>ยังไม่มีรายการ</div>
      <div className="flex flex-col h-full">
        <div className="flex flex-col min-h-0 flex-1 items-center justify-center text-center">
          <Image width={50} height={50} src="/assets/07-latte.svg" alt="" />
          เพิ่มเมนูจากรายการ
          <br /> เพื่อเริ่มออเดอร์
        </div>
      </div>
    </>
  );
}
