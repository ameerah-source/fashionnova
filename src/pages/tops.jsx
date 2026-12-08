import ShopSidebar from "../components/ShopSidebar";
function Tops() {
  const tops = [
    { image: "/images/top1.avif", name: "Classic Everyday Top", price: "₦18,300", oldPrice: "₦27,400" },
    { image: "/images/top2.webp", name: "Graphic Print Tee", price: "₦21,300", oldPrice: "₦30,400", colors: ["black", "pink"] },
    { image: "/images/top3.webp", name: "Ribbed Basic Top", price: "₦18,300", oldPrice: "₦27,400" },
    { image: "/images/top5.webp", name: "Long Sleeve Top", price: "₦23,300", oldPrice: "₦32,400" },
    { image: "/images/top5.avif", name: "Casual Fitted Tee", price: "₦19,300", oldPrice: "₦28,400" },
    { image: "/images/top6.webp", name: "Off Shoulder Top", price: "₦22,300", oldPrice: "₦31,400" },
    { image: "/images/top7.webp", name: "Button Down Shirt", price: "₦25,300", oldPrice: "₦35,400", colors: ["blue", "red", "brown"] },
    { image: "/images/top8.webp", name: "Sleeveless Top", price: "₦17,300", oldPrice: "₦26,400" },
    { image: "/images/top9.webp", name: "Oversized Graphic Tee", price: "₦20,300", oldPrice: "₦29,400" },
    { image: "/images/top10.webp", name: "Square Neck Top", price: "₦22,300", oldPrice: "₦31,400" },
    { image: "/images/top11.webp", name: "Cropped Button Top", price: "₦19,300", oldPrice: "₦28,400" },
    { image: "/images/top12.webp", name: "Elegant Blouse", price: "₦27,300", oldPrice: "₦37,400" },
    { image: "/images/top13.avif", name: "Basic Cotton Tee", price: "₦16,300", oldPrice: "₦25,400" },
    { image: "/images/top14.webp", name: "Ruched Detail Top", price: "₦23,300", oldPrice: "₦33,400", colors: ["black", "green"] },
    { image: "/images/top15.webp", name: "Halter Neck Top", price: "₦21,300", oldPrice: "₦30,400" },
    { image: "/images/top16.webp", name: "Satin Blouse", price: "₦28,300", oldPrice: "₦38,400" },
    { image: "/images/top17.webp", name: "V Neck Top", price: "₦18,300", oldPrice: "₦27,400" },
    { image: "/images/top18.webp", name: "Striped Shirt", price: "₦24,300", oldPrice: "₦34,400", colors: ["black", "pink", "red", "white"] },
    { image: "/images/top19.avif", name: "Mesh Detail Top", price: "₦20,300", oldPrice: "₦29,400" },
    { image: "/images/top20.webp", name: "Denim Shirt", price: "₦26,300", oldPrice: "₦36,400" },
    { image: "/images/top21.webp", name: "Peplum Top", price: "₦23,300", oldPrice: "₦33,400" },
    { image: "/images/top22.webp", name: "Casual Tank Top", price: "₦17,300", oldPrice: "₦26,400", colors: ["black", "pink", "olive"] },
    { image: "/images/top23.webp", name: "Corset Style Top", price: "₦25,300", oldPrice: "₦35,400" },
    { image: "/images/top24.webp", name: "Floral Blouse", price: "₦24,300", oldPrice: "₦34,400" },
    { image: "/images/top25.webp", name: "Relaxed Fit Tee", price: "₦19,300", oldPrice: "₦28,400" },
    { image: "/images/top26.webp", name: "Knit Sweater Top", price: "₦29,300", oldPrice: "₦39,400" },
    { image: "/images/top27.webp", name: "Asymmetric Top", price: "₦22,300", oldPrice: "₦31,400", colors: ["black", "pink"] },
    { image: "/images/top28.webp", name: "Classic White Shirt", price: "₦26,300", oldPrice: "₦36,400" },
  ];

  return (
  <div className="flex">

    <ShopSidebar />

    <section className="flex-1 min-w-0 px-8 py-10">
      <h1 className="text-2xl font-bold mb-6 text-black">
        SHOP TOPS
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {tops.map((item) => (
          <div key={item.image} className="min-w-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-110 object-cover"
            />

            <h2 className="font-semibold text-sm mt-3 text-black">
              {item.name}
            </h2>
                        <div className="mt-2">
              <div className="flex gap-3">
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
     </div>
        ))}
      </div>
    </section>
  </div>
  );
}

export default Tops;