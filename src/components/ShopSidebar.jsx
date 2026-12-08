
function ShopSidebar() {
  const colors = [
    { name: "Black", color: "bg-gray-700" },
    { name: "Blue", color: "bg-sky-500" },
    { name: "White", color: "bg-white border border-gray-300" },
    { name: "Pink", color: "bg-pink-400" },
    { name: "Brown", color: "bg-[#92715f]" },
    { name: "Red", color: "bg-red-500" },
    { name: "Yellow", color: "bg-yellow-300" },
    { name: "Green", color: "bg-green-500" },
    { name: "Grey", color: "bg-gray-400" },
    { name: "Purple", color: "bg-purple-500" },
    { name: "Orange", color: "bg-orange-400" },
    { name: "Gold", color: "bg-yellow-500" },
  ];

  const sizes = ["XXS", "XS", "S", "S/M", "M", "L", "XL", "XXL"];

  return (
    <aside className="w-64 shrink-0 px-5 py-6 text-black sticky top-6 self-start h-fit">

      <div className="flex justify-between mb-6">
        <h2 className="font-semibold">Refine by</h2>
        <p className="text-gray-500 text-sm">6,458 products</p>
      </div>

      <input
        type="text"
        placeholder="Search within this category..."
        className="w-full border-b py-3 mb-8 outline-none text-sm"
      />

      <div className="border-b pb-6 mb-6">
        <h3 className="font-semibold mb-5">Holiday Deals 🎁</h3>
        <p className="text-sm pl-5">Shop Deals</p>
      </div>

      <div className="border-b pb-6 mb-6">
        <h3 className="font-semibold mb-5">Size</h3>

        <div className="grid grid-cols-3 gap-3">
          {sizes.map((size) => (
            <div
              key={size}
              className="border text-center py-3 text-sm cursor-pointer"
            >
              {size}
            </div>
          ))}
        </div>

        <p className="underline text-sm mt-5 cursor-pointer">
          View More
        </p>
      </div>

      <div>
        <h3 className="font-semibold mb-5">Colors</h3>

        <div className="grid grid-cols-2 gap-y-5">
          {colors.map((item) => (
            <div key={item.name} className="flex items-center gap-3">
              <span className={`w-8 h-8 rounded-full ${item.color}`}></span>
              <span className="text-sm">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

    </aside>
  );
}

export default ShopSidebar;
