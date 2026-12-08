import ShopSidebar from "../components/ShopSidebar";
function Dresses() {
  const dresses = [
    { image: "/images/dress1.webp", name: "Elegant Satin Maxi Dress", price: "₦48,300", oldPrice: "₦58,400" },
    { image: "/images/dress2.webp", name: "Classic Mini Dress", price: "₦35,300", oldPrice: "₦45,400", colors: ["black", "pink"] },
    { image: "/images/dress3.webp", name: "Ruched Bodycon Dress", price: "₦38,300", oldPrice: "₦48,400" },
    { image: "/images/dress4.webp", name: "Floral Print Maxi Dress", price: "₦42,300", oldPrice: "₦52,400" },
    { image: "/images/dress5.webp", name: "Off Shoulder Mini Dress", price: "₦36,300", oldPrice: "₦46,400", colors: ["beige", "brown"] },
    { image: "/images/dress6.webp", name: "Elegant Evening Gown", price: "₦65,300", oldPrice: "₦75,400" },
    { image: "/images/dress7.avif", name: "Ribbed Knit Midi Dress", price: "₦39,300", oldPrice: "₦49,400" },
    { image: "/images/dress8.webp", name: "Classic Shirt Dress", price: "₦34,300", oldPrice: "₦44,400", colors: ["black", "green", "sage"] },
    { image: "/images/dress9.webp", name: "Strapless Satin Dress", price: "₦45,300", oldPrice: "₦55,400" },
    { image: "/images/dress10.webp", name: "Pleated Midi Dress", price: "₦41,300", oldPrice: "₦51,400" },
    { image: "/images/dress11.avif", name: "Lace Detail Mini Dress", price: "₦43,300", oldPrice: "₦53,400", colors: ["plum", "white"] },
    { image: "/images/dress12.webp", name: "Long Sleeve Maxi Dress", price: "₦49,300", oldPrice: "₦59,400" },
    { image: "/images/dress13.webp", name: "Square Neck Midi Dress", price: "₦37,300", oldPrice: "₦47,400" },
    { image: "/images/dress14.webp", name: "Corset Detail Mini Dress", price: "₦46,300", oldPrice: "₦56,400", colors: ["black", "white"] },
    { image: "/images/dress15.webp", name: "Flowy Summer Dress", price: "₦35,300", oldPrice: "₦45,400" },
    { image: "/images/dress16.avif", name: "Velvet Evening Dress", price: "₦55,300", oldPrice: "₦65,400" },
    { image: "/images/dress17.webp", name: "Halter Neck Maxi Dress", price: "₦47,300", oldPrice: "₦57,400", colors: ["red", "orange", "yellow"] },
    { image: "/images/dress18.webp", name: "Denim Mini Dress", price: "₦39,300", oldPrice: "₦49,400" },
    { image: "/images/dress19.webp", name: "Asymmetric Midi Dress", price: "₦42,300", oldPrice: "₦52,400" },
    { image: "/images/dress20.webp", name: "Sequin Party Dress", price: "₦58,300", oldPrice: "₦68,400" },
    { image: "/images/dress21.webp", name: "Wrap Front Maxi Dress", price: "₦44,300", oldPrice: "₦54,400", colors: ["blue", "orange", "gold"] },
    { image: "/images/dress22.webp", name: "One Shoulder Mini Dress", price: "₦40,300", oldPrice: "₦50,400" },
    { image: "/images/dress23.webp", name: "Tiered Ruffle Dress", price: "₦38,300", oldPrice: "₦48,400" },
    { image: "/images/dress24.webp", name: "Satin Slip Midi Dress", price: "₦43,300", oldPrice: "₦53,400", colors: ["black", "plum"] },
    { image: "/images/dress25.webp", name: "Knit Sweater Dress", price: "₦41,300", oldPrice: "₦51,400" },
    { image: "/images/dress26.webp", name: "Floral Wrap Dress", price: "₦37,300", oldPrice: "₦47,400", colors: ["red", "orange", "gold"] },
    { image: "/images/dress27.webp", name: "Elegant Blazer Dress", price: "₦52,300", oldPrice: "₦62,400" },
    { image: "/images/dress28.webp", name: "Classic A-Line Midi Dress", price: "₦39,300", oldPrice: "₦49,400" },
  ];

 return (
  <div className="flex">

    <ShopSidebar />

    <section className="flex-1 min-w-0 px-8 py-10">
      <h1 className="text-2xl font-bold mb-6 text-black">
        SHOP DRESSES
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {dresses.map((item) => (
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

export default Dresses;