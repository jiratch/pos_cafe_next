import Image from "next/image";

export default function Orders() {
  return (
    <>
      <div className="flex flex-col h-full border">
        <div className="text-lg font-bold pt-6 pl-6">ออเดอร์</div>
        <div className="pl-6">ยังไม่มีรายการ</div>
        <div className="flex flex-col h-full">
          <div className="flex flex-col min-h-0 flex-1 items-center justify-center text-center">
            <Image width={50} height={50} src="/assets/07-latte.svg" alt="" />
            เพิ่มเมนูจากรายการ
            <br /> เพื่อเริ่มออเดอร์
          </div>
          <div className="flex flex-col border-t p-4">
            <div className="flex flex-row justify-between">
              <div className="mb-2">ยอดรวม</div>
              <div> 0 บาท</div>
            </div>
            <button className="h-12 rounded-2xl text-white font-semibold bg-[#9CC87A]">
              ชำระเงิน
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
