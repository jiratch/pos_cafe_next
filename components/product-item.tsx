import Image from "next/image";

interface ProductProps {
  img: string;
  name: string;
  price: number;
}

export default function ProductItem({ ...props }: ProductProps) {
  const { img, name, price } = props;
  return (
    <div className="flex flex-col items-start p-2 w-48 h-40 bg-white border rounded-2xl shadow-lg">
      <Image
        width={70}
        height={70}
        style={{ marginBottom: 12 }}
        src={img}
        alt={""}
      />
      <div className="text-black pl-3">{name}</div>
      <div className="text-black pl-3">{price} บาท</div>
    </div>
  );
}

