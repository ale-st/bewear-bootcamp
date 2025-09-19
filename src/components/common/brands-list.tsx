import BrandIcon from "./brand-icon";

const BrandsList = () => {
  const brands = [
    { brandName: "Converse", imgSrc: "/converse.svg" },
    { brandName: "Adidas", imgSrc: "/adidas.svg" },
    { brandName: "New Balance", imgSrc: "/new-balance.svg" },
    { brandName: "Nike", imgSrc: "/nike.svg" },
    { brandName: "Polo", imgSrc: "/polo.svg" },
    { brandName: "Puma", imgSrc: "/puma.svg" },
    { brandName: "Zara", imgSrc: "/zara.svg" },
  ];

  return (
    <div className="space-y-6">
      <h3 className="px-5 font-semibold">Marcas parceiras</h3>
      <div className="flex w-full gap-4 overflow-x-auto px-5 [&::-webkit-scrollbar]:hidden">
        {brands.map((brand, key) => (
          <BrandIcon
            key={key}
            brandName={brand.brandName}
            imgSrc={brand.imgSrc}
          />
        ))}
      </div>
    </div>
  );
};

export default BrandsList;
