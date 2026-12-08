import ShopSidebar from "../components/ShopSidebar";
function Loungewear() {
  const loungewear = [
    { image: "/images/lounge1.avif", name: "Soft Ribbed Lounge Set", price: "₦32,300", oldPrice: "₦42,400" },
    { image: "/images/lounge2.webp", name: "Cozy Oversized Sweatshirt", price: "₦28,300", oldPrice: "₦38,400", colors: ["black", "orange", "gold"] },
    { image: "/images/lounge3.webp", name: "Relaxed Jogger Set", price: "₦35,300", oldPrice: "₦45,400" },
    { image: "/images/lounge4.webp", name: "Classic Lounge Pants", price: "₦24,300", oldPrice: "₦34,400" },
    { image: "/images/lounge5.webp", name: "Soft Knit Lounge Set", price: "₦38,300", oldPrice: "₦48,400", colors: ["yellow", "orange"] },
    { image: "/images/lounge6.webp", name: "Casual Wide Leg Pants", price: "₦26,300", oldPrice: "₦36,400" },
    { image: "/images/lounge7.webp", name: "Comfy Hoodie Set", price: "₦39,300", oldPrice: "₦49,400" },
    { image: "/images/lounge8.webp", name: "Basic Lounge Shorts Set", price: "₦25,300", oldPrice: "₦35,400" },
    { image: "/images/lounge9.webp", name: "Oversized Lounge Tee", price: "₦19,300", oldPrice: "₦29,400" },
    { image: "/images/lounge10.webp", name: "Fleece Jogger Pants", price: "₦29,300", oldPrice: "₦39,400", colors: ["black", "red"] },
    { image: "/images/lounge11.webp", name: "Relaxed Knit Cardigan Set", price: "₦42,300", oldPrice: "₦52,400" },
    { image: "/images/lounge12.webp", name: "Cotton Lounge Co-ord", price: "₦34,300", oldPrice: "₦44,400" },
    { image: "/images/lounge13.webp", name: "Classic Sweatpants", price: "₦27,300", oldPrice: "₦37,400" },
    { image: "/images/lounge14.webp", name: "Soft Long Sleeve Set", price: "₦36,300", oldPrice: "₦46,400", colors: ["plum", "pink"] },
    { image: "/images/lounge15.webp", name: "Waffle Knit Lounge Set", price: "₦37,300", oldPrice: "₦47,400" },
    { image: "/images/lounge16.webp", name: "Relaxed Fit Hoodie", price: "₦31,300", oldPrice: "₦41,400" },
    { image: "/images/lounge17.webp", name: "Ribbed Lounge Leggings", price: "₦23,300", oldPrice: "₦33,400", colors: ["black", "purple", "pink"] },
    { image: "/images/lounge18.webp", name: "Soft Button Down Set", price: "₦40,300", oldPrice: "₦50,400" },
    { image: "/images/lounge19.webp", name: "Everyday Lounge Top", price: "₦21,300", oldPrice: "₦31,400" },
    { image: "/images/lounge20.webp", name: "Wide Leg Lounge Set", price: "₦35,300", oldPrice: "₦45,400" },
    { image: "/images/lounge21.webp", name: "Cozy Zip Up Hoodie", price: "₦33,300", oldPrice: "₦43,400", colors: ["black", "brown", "beige"] },
    { image: "/images/lounge22.webp", name: "Casual Lounge Shorts", price: "₦20,300", oldPrice: "₦30,400" },
    { image: "/images/lounge23.webp", name: "Fleece Lounge Set", price: "₦41,300", oldPrice: "₦51,400" },
    { image: "/images/lounge24.webp", name: "Relaxed Cotton Joggers", price: "₦28,300", oldPrice: "₦38,400", colors: ["black", "red", "sage"] },
    { image: "/images/lounge25.webp", name: "Minimalist Knit Set", price: "₦39,300", oldPrice: "₦49,400" },
    { image: "/images/lounge26.webp", name: "Oversized Crewneck", price: "₦30,300", oldPrice: "₦40,400" },
    { image: "/images/lounge27.webp", name: "Comfy Everyday Set", price: "₦34,300", oldPrice: "₦44,400", colors: ["black", "teal", "pink"] },
    { image: "/images/lounge28.webp", name: "Classic Relaxed Lounge Set", price: "₦37,300", oldPrice: "₦47,400" },
  ];

 return (
  <div className="flex">

    <ShopSidebar />

    <section className="flex-1 min-w-0 px-8 py-10">
      <h1 className="text-2xl font-bold mb-6 text-black">
        SHOP LOUNGEWEAR
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {loungewear.map((item) => (
          <div key={item.image} className="min-w-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-110 object-cover"
            />

            <h2 className="font-semibold text-sm mt-3 text-black">
              {item.name}
            </h2>

            <div className="flex gap-3 mt-2">
              <p className="font-bold text-red-500">{item.price}</p>
              <p className="text-gray-500 line-through">
                {item.oldPrice}
              </p>
            </div>

            {item.colors && (
  <div className="flex gap-2 mt-2">
    {item.colors.map((color) => (
      <span
        key={color}
        className="w-4 h-4 rounded-full border border-gray-300 cursor-pointer hover:scale-125 hover:ring-2 hover:ring-gray-400 transition duration-200"
        style={{ backgroundColor: color }}
      ></span>
    ))}
  </div>
)}
          </div>
        ))}
      </div>
    </section>

  </div>
  );
}

export default Loungewear;