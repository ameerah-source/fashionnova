import ShopSidebar from "../components/ShopSidebar";
function Shoes() {
  const shoes = [
    { image: "/images/shoes1.webp", name: "Classic Everyday Sneakers", price: "₦28,300", oldPrice: "₦38,400" },
    { image: "/images/shoes2.webp", name: "Elegant Strappy Heels", price: "₦32,300", oldPrice: "₦42,400", colors: ["black", "red", "pink"] },
    { image: "/images/shoes3.webp", name: "Platform Sandals", price: "₦25,300", oldPrice: "₦35,400" },
    { image: "/images/shoes4.webp", name: "Pointed Toe Heels", price: "₦35,300", oldPrice: "₦45,400" },
    { image: "/images/shoes5.webp", name: "Classic Ballet Flats", price: "₦22,300", oldPrice: "₦32,400", colors: ["red", "green"] },
    { image: "/images/shoes6.webp", name: "Chunky Sole Sneakers", price: "₦30,300", oldPrice: "₦40,400" },
    { image: "/images/shoes7.webp", name: "Knee High Boots", price: "₦45,300", oldPrice: "₦55,400", colors: ["red", "blue"] },
    { image: "/images/shoes8.webp", name: "Minimalist Slide Sandals", price: "₦19,300", oldPrice: "₦29,400" },
    { image: "/images/shoes9.webp", name: "Ankle Strap Heels", price: "₦33,300", oldPrice: "₦43,400", colors: ["beige", "pink", "brown"] },
    { image: "/images/shoes10.webp", name: "Retro Running Sneakers", price: "₦29,300", oldPrice: "₦39,400", },
    { image: "/images/shoes11.webp", name: "Square Toe Mules", price: "₦27,300", oldPrice: "₦37,400" },
    { image: "/images/shoes12.webp", name: "Faux Leather Boots", price: "₦42,300", oldPrice: "₦52,400", colors: ["black", "white"] },
    { image: "/images/shoes13.webp", name: "Woven Flat Sandals", price: "₦21,300", oldPrice: "₦31,400" },
    { image: "/images/shoes14.webp", name: "Lace Up Sneakers", price: "₦28,300", oldPrice: "₦38,400" },
    { image: "/images/shoes15.jpg", name: "Sculpted Block Heels", price: "₦34,300", oldPrice: "₦44,400" },
    { image: "/images/shoes16.jpg", name: "Classic Loafers", price: "₦31,300", oldPrice: "₦41,400" },
    { image: "/images/shoes17.webp", name: "Open Toe Mules", price: "₦26,300", oldPrice: "₦36,400", colors: ["red", "orange"] },
    { image: "/images/shoes18.webp", name: "Knee High Pointed Boots", price: "₦48,300", oldPrice: "₦58,400" },
    { image: "/images/shoes19.webp", name: "Sporty Platform Sneakers", price: "₦30,300", oldPrice: "₦40,400" },
    { image: "/images/shoes20.webp", name: "Rhinestone Heels", price: "₦39,300", oldPrice: "₦49,400" },
    { image: "/images/shoes21.webp", name: "Casual Slip On Flats", price: "₦23,300", oldPrice: "₦33,400" },
    { image: "/images/shoes22.webp", name: "Strappy Flat Sandals", price: "₦20,300", oldPrice: "₦30,400", colors: ["red", "sage"] },
    { image: "/images/shoes23.webp", name: "Western Ankle Boots", price: "₦43,300", oldPrice: "₦53,400" },
    { image: "/images/shoes24.webp", name: "Elegant Slingback Heels", price: "₦36,300", oldPrice: "₦46,400" },
    { image: "/images/shoes25.webp", name: "Mesh Detail Sneakers", price: "₦29,300", oldPrice: "₦39,400" },
    { image: "/images/shoes26.webp", name: "Platform Mary Janes", price: "₦32,300", oldPrice: "₦42,400", colors: ["teal", "pink"] },
    { image: "/images/shoes27.webp", name: "Faux Suede Knee Boots", price: "₦46,300", oldPrice: "₦56,400" },
    { image: "/images/shoes28.jpg", name: "Minimalist Heeled Sandals", price: "₦34,300", oldPrice: "₦44,400" },
  ];

 return (
  <div className="flex">

    <ShopSidebar />

    <section className="flex-1 min-w-0 px-8 py-10">
      <h1 className="text-2xl font-bold mb-6 text-black">
        SHOP SHOES
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {shoes.map((item) => (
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

export default Shoes;