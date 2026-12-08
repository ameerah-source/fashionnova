import { Routes, Route } from 'react-router-dom'

import Navbar from "./components/navbar"
import Footer from './components/footer'
import Tops from "./pages/tops"
import Shoes from "./pages/shoes"
import Loungewear from "./pages/loungewear"
import Dresses from "./pages/dresses"


const categories = [
  { image: "/images/brown.webp", name: "Everything  Hallelujah Vibes Washed Tee", price: "#21,300", oldPrice: "#30,400"},
  { image: "/images/tee.webp" , name: "Boots and Bling Cowgirl Thing Tee", price: "#18,300", oldPrice: "#27,400"},
  { image: "/images/graphic.webp", name: "Resilience Chrome Graphic Tee",  price: "#18,300", oldPrice: "#30,400" },
  { image: "/images/slinky.webp", name: "Sugarplum Faux Fur Slinky Maxi Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/midi.webp", name: "Ancient Jacquard Midi Dress Cape Set", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/feather.webp", name: "Patricia Lurex Feather Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/cape.webp", name: "Ancient Jacquard Midi Dress Cape Set", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/satin.webp", name: "Ruby Satin Blazer Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/ribbed.webp", name: "Holly Ribbed Sweater Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/velvet.webp", name: "Velvet Allure Mini Dress Set", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/plum.webp", name: "Sugarplum Slinky Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/tinsel.webp", name: "Tinsel Darling Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/classic.webp", name: "Classic Sculpting High Rise Jean", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/strap.webp", name: "", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/lace.webp", name: "Daniella Lave Halter Maxi Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/skull.webp", name: "Eternal Love Skull Shirt", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/faux.avif", name: "Festive Faux Maxi Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/feather.webp", name: "Aryanna Feather Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/sequin.webp", name: "Sequin Mini Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/crop.webp", name: "Tequilla Crop Top", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/rich.webp", name: "Rich Lace Pants", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/stretch.webp", name: "Stretch Flare Pants", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/waffle.webp", name: "Waffle Short Set", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/glamour.webp", name: "Glamour Satin Maxi Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/glam.webp", name: "Jacquard Glam Mini Short Set", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/ponte.webp", name: "Festive Fur Ponte Maxi Dress", price: "#68,300", oldPrice: "#91,100" },
  { image: "/images/winter.webp", name: "Winter Gala Satin Midi Dress", price: "#68,300", oldPrice: "#91,100" },
   { image: "/images/gl.webp", name: "High Neck Denim Jacket", price: "#68,300", oldPrice: "#91,100" },




]
function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <section>
                <img src="/images/red.avif" alt="" />
              </section>

              <section className='px-8 py-10'>
                <h1 className='font-bold ml-20 mb-10 text-3xl'>THE TREND REPORT</h1>
                <div className='mt-8 flex flex-row gap-4'>
                <div>
                  <img src="/images/fabric.avif" alt="" />
                  <a>Fabric Studio:Second Skin</a>
                </div>

                <div>
                  <img src="/images/sag.avif" alt="" />
                  <a>Sag Energy</a>
                </div>

                <div>
                  <img src="/images/hues.avif" alt="" />
                  <a>Holiday Hues</a>
                </div>

                <div>
                  <img src="/images/invite.avif" alt="" />
                  <a>You're invited</a>
                </div>
                </div>
              </section>

              <section>
                <img src="/images/main.avif" alt="" />
              </section>

              <section className='px-12 py-10'>
                <h1 className='font-bold text-3xl'>SHOP BY BRAND</h1>
                <div className='grid grid-cols-6 gap-3'>
                  <div>
                    <img src="/images/men.avif" alt="" className='h-64 w-52' />
                  </div>
                  <div>
                    <img src="/images/nova.avif" alt="" className='h-64 w-52'/>
                  </div>
                  <div>
                    <img src="/images/curve.avif" alt="" className='h-64 w-52'/>
                  </div>
                  <div>
                    <img src="/images/kids.avif" alt="" className='h-64 w-52'/>
                  </div>
                  <div>
                    <img src="/images/sculpt.avif" alt="" className='h-64 w-52'/>
                  </div>
                  <div>
                    <img src="/images/luxe.avif" alt="" className='h-64 w-52'/>
                  </div>
                </div>
              </section>

              <section>
                <img src="/images/deals.avif" alt="" />
              </section>

              <section>
                <img src="/images/art.avif" alt="" />
              </section>


<section className="px-8 py-10">
  <h2 className="text-3xl font-bold mb-6">
    SHOP BY CATEGORY
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-6 grid-rows-none md:grid-rows-2 gap-3 md:h-screen">

    <div className="relative col-span-2 md:row-span-2 overflow-hidden">
      <img
        src="/images/dresses.avif"alt="" className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-5 text-white font-bold text-xl">
        Dresses
      </h3>
    </div>

    <div className="relative col-span-2 overflow-hidden">
      <img
        src="/images/sets.avif" alt="" className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-5 text-white font-bold">
        Matching Sets
      </h3>
    </div>

    <div className="relative overflow-hidden">
      <img
        src="/images/bottoms.avif" alt="" className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-3 text-white font-bold">
        Bottoms
      </h3>
    </div>

    <div className="relative overflow-hidden">
      <img
        src="/images/sweaters.avif" alt=""className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-3 text-white font-bold">
        Sweaters
      </h3>
    </div>

    <div className="relative col-span-2 overflow-hidden">
      <img
        src="/images/tops.avif"alt="" className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-5 text-white font-bold">
        Tops
      </h3>
    </div>

    <div className="relative overflow-hidden">
      <img
        src="/images/shoes.avif"alt="" className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-3 text-white font-bold">
        Shoes
      </h3>
    </div>

    <div className="relative overflow-hidden">
      <img
        src="/images/cold.avif"alt="" className="w-full h-full object-cover"
      />
      <h3 className="absolute bottom-5 left-3 text-white font-bold">
        Cold Weather
      </h3>
    </div>

  </div>
</section>

  <section className='bg-black h-64'>
    <div className='top-0 left-0 text-center '>
   <h1 className='text-white'>
    60%-80% OFF SALE
   </h1>
   <a className='text-white'>
    SHOP NOW
    </a>
    </div>
</section>

<section className='px-20 py-8'>
  <h1 className='text-3xl font-bold'>
    SHOP THE LATEST
  </h1>
  <div className='text-black flex gap-4'>
  <button className='px-6 py-3 bg-gray-200 rounded-2xl cursor-pointer'>FOR YOU</button>
  <button className='px-6 py-3 bg-gray-200 rounded-2xl cursor-pointer'>NEW IN</button>
  <button className='px-6 py-3 bg-gray-200 rounded-2xl cursor-pointer'>SALE</button>
  <button className='px-6 py-3 bg-gray-200 rounded-2xl cursor-pointer'>DRESSES</button>
  <button className='px-6 py-3 bg-gray-200 rounded-2xl cursor-pointer'>JEANS</button>
  <button className='px-6 py-3 bg-gray-200 rounded-2xl cursor-pointer'>SETS</button>
  </div>
</section>

<section className="px-8 py-10">
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {categories.map((item) => (
      <div key={item.name}>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-110 object-cover"
        />

        <h2 className="font-semibold text-sm mt-3 text-black">
          {item.name}
        </h2>
        <div className="flex gap-3 mt-2">
          <p className="font-bold text-red-500">
    {item.price}
          </p>

         <p className="text-black line-through">
    {item.oldPrice}
         </p>
</div>
      </div>
    ))}
  </div>
</section>

</>

    }
        />

        <Route path="/tops" element={<Tops />} />
        <Route path="/shoes" element={<Shoes />} />
        <Route path="/loungewear" element={<Loungewear />} />
        <Route path="/dresses" element={<Dresses />} />

      </Routes>
      <Footer />
    </div>
  )
}

export default App
