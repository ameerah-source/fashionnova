import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className="relative z-50 w-full bg-white text-black">

      <nav className="relative px-10 flex items-center justify-between bg-white">
        <img
          src="/images/fc.svg" alt="Fashion Nova" className="mt-6"
        />

        <div className="flex justify-start gap-5 mt-6">

          <details className="static group">

            <summary className="cursor-pointer list-none">
              WOMEN
            </summary>

            <div className="absolute left-0 top-full w-full bg-white shadow-md z-50">

              <div className="flex items-center justify-center gap-10 py-6 bg-white">

                <div className="relative group/menu">

                  <Link to="/tops">
                    Tops
                  </Link>

                  <div className="hidden group-hover/menu:grid grid-cols-4 gap-8 absolute left-1/2 -translate-x-1/2 top-full w-500 bg-white shadow-md p-8 z-50">

                    <div className="flex flex-col gap-3">
                      <h3>Shop All Tops</h3>
                      <a>New Arrivals</a>
                      <a>Best Sellers</a>
                      <a>Casual Tops</a>
                      <a>Shop All Tops</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY STYLE</h3>
                      <a>Basic Tops</a>
                      <a>Crop Tops</a>
                      <a>Going Out Tops</a>
                      <a>Blouses</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>Shop by Occasion</h3>
                      <a>Long Sleeve Tops</a>
                      <a>Short Sleeve Tops</a>
                      <a>Sleeveless Tops</a>
                      <a>Off Shoulder Tops</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY TREND</h3>
                      <a>Corset Tops</a>
                      <a>Bodysuits</a>
                      <a>Tube Tops</a>
                      <a>Halter Tops</a>
                    </div>

                  </div>
                </div>

                <div className="relative group/menu">

                  <Link to="/shoes">
                    Shoes
                  </Link>

                  <div className="hidden group-hover/menu:grid grid-cols-4 gap-8 absolute left-1/2 -translate-x-1/2 top-full w-400 bg-white shadow-md p-8 z-50">

                    <div className="flex flex-col gap-3">
                      <h3>Shop All Shoes</h3>
                      <a>New Arrivals</a>
                      <a>Best Sellers</a>
                      <a>Trending Shoes</a>
                      <a>Shop All Shoes</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY STYLE</h3>
                      <a>Heels</a>
                      <a>Sandals</a>
                      <a>Sneakers</a>
                      <a>Flats</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>Shop by Trend</h3>
                      <a>Ankle Boots</a>
                      <a>Knee High Boots</a>
                      <a>Western Boots</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY HEEL HEIGHT</h3>
                      <a>Party Shoes</a>
                      <a>Casual Shoes</a>
                      <a>Work Shoes</a>
                      <a>Evening Shoes</a>
                    </div>

                  </div>
                </div>

                <div className="relative group/menu">

                  <Link to="/loungewear">
                    Loungewear
                  </Link>

                  <div className="hidden group-hover/menu:grid grid-cols-4 gap-8 absolute left-1/2 -translate-x-1/2 top-full w-370 bg-white shadow-md p-8 z-50">

                    <div className="flex flex-col gap-3">
                      <h3>Shop All Loungewear</h3>
                      <a>New Arrivals</a>
                      <a>Best Sellers</a>
                      <a>Cozy Essentials</a>
                      <a>Shop All Loungewear</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY STYLE</h3>
                      <a>Lounge Sets</a>
                      <a>Matching Sets</a>
                      <a>Two Piece Sets</a>
                      <a>Pajama Sets</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>Shop by Trend</h3>
                      <a>Lounge Tops</a>
                      <a>Sweatshirts</a>
                      <a>Hoodies</a>
                      <a>T-Shirts</a>
                    </div>

                  </div>
                </div>

                <div className="relative group/menu">

                  <Link to="/dresses">
                    Dresses
                  </Link>

                  <div className="hidden group-hover/menu:grid grid-cols-4 gap-8 absolute left-1/2 -translate-x-1/2 top-full w-420 bg-white shadow-md p-8 z-50">

                    <div className="flex flex-col gap-3">
                      <h3>Shop All Dresses</h3>
                      <a>New Arrivals</a>
                      <a>Best Sellers</a>
                      <a>Little Black Dresses</a>
                      <a>Shop All Dresses</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY STYLE</h3>
                      <a>Bodycon Dresses</a>
                      <a>Casual Dresses</a>
                      <a>Party Dresses</a>
                      <a>Formal Dresses</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>Shop by Occasion</h3>
                      <a>Mini Dresses</a>
                      <a>Midi Dresses</a>
                      <a>Maxi Dresses</a>
                      <a>Knee Length Dresses</a>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3>SHOP BY TREND</h3>
                      <a>Satin Dresses</a>
                      <a>Cut Out Dresses</a>
                      <a>Off Shoulder Dresses</a>
                      <a>Floral Dresses</a>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          </details>

          <a>PLUS+CURVE</a>
          <a>MEN</a>
          <a>SPORTS</a>
          <a>KIDS</a>

        </div>

        <div className="flex items-center gap-6 mt-6">

          <img src="/images/up.png" alt="Update" className="w-6 h-6 object-contain" />

          <img src="/images/account.png" alt="Account" className="w-6 h-6 object-contain" />

          <img src="/images/favorite.png" alt="Favorite" className="w-6 h-6 object-contain" />

          <img src="/images/bag.png" alt="Bag" className="w-6 h-6 object-contain" />

        </div>

      </nav>
    </header>
  )
}

export default Navbar

