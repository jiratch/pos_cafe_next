"use client";
import { useOrderStore } from "@/app/store/orders-store";
import Image from "next/image";

export default function Orders() {
  const { products, totalPrice } = useOrderStore();

  return (
    <div className="flex h-full min-h-0 flex-col border">
      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="shrink-0 pt-6 pl-6 text-lg font-bold">ออเดอร์</div>
        {products.length > 0 ? (
          products.map((product, index) => (
            <div key={index} className="p-4 border-b">
              <div className="flex justify-between">
                <div className="flex flex-row items-center gap-2">
                  <div>{product.name}</div>
                  <div> x{product.qty}</div>
                  {product.options && (
                    <div className="ml-2 text-sm text-gray-500">
                      {product.options.size}, {product.options.sweetness},{" "}
                      {product.options.type}
                    </div>
                  )}
                </div>

                <div>{product.price} บาท</div>
              </div>
            </div>
          ))
        ) : (
          <EmptyOrderComponent />
        )}
      </div>

      <div className="shrink-0 flex flex-col border-t p-4">
        <div className="flex flex-row justify-between">
          <div className="mb-2">ยอดรวม</div>
          <div>{totalPrice} บาท</div>
        </div>
        <button className="h-12 rounded-2xl text-white font-semibold bg-[#9CC87A]">
          ชำระเงิน
        </button>
      </div>
    </div>
  );
}

function EmptyOrderComponent() {
  return (
    <>
      <div className="pl-6">ยังไม่มีรายการ</div>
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
