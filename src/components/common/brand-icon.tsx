import Image from "next/image";

interface BrandIconProps {
  brandName: string;
  imgSrc: string;
}

const BrandIcon = ({ brandName, imgSrc }: BrandIconProps) => {
  return (
    <div className="flex min-w-[80px] flex-col items-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-gray-300 p-6 py-1 shadow">
        <Image
          className=""
          src={imgSrc}
          alt={brandName}
          width={30}
          height={30}
        />
      </div>
      <p className="mt-2 text-center text-xs font-medium">{brandName}</p>
    </div>
  );
};

export default BrandIcon;
