
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white pt-12 text-xs font-sans">

      <div className="max-w-7xl mx-auto px-6 md:px-8 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.9fr_2fr] gap-8">

        <div>
          <h4 className="font-bold tracking-wider uppercase mb-4">
            SHOP FASTER WITH THE APP
          </h4>

          <div className="flex flex-wrap gap-2.5">

            <Link to="/app-store" className="flex items-center gap-2 border border-neutral-600 hover:border-white rounded-md px-3 py-1.5">
              <span className="text-xl"></span>
              <div className="flex flex-col leading-tight">
                <span className="text-[9px] text-neutral-300">Download on the</span>
                <strong className="text-[13px]">App Store</strong>
              </div>
            </Link>

            <Link to="/google-play" className="flex items-center gap-2 border border-neutral-600 hover:border-white rounded-md px-3 py-1.5">
              <span className="text-xl">▶</span>
              <div className="flex flex-col leading-tight">
                <span className="text-[9px] text-neutral-300">GET IT ON</span>
                <strong className="text-[13px]">Google Play</strong>
              </div>
            </Link>

          </div>
        </div>

        <div>
          <h4 className="font-bold tracking-wider uppercase mb-4">HELP</h4>
          <ul className="space-y-3 text-neutral-200 text-[13px]">
            <li><Link to="/help-center" className="hover:underline">Help Center</Link></li>
            <li><Link to="/track-order" className="hover:underline">Track Order</Link></li>
            <li><Link to="/shipping-info" className="hover:underline">Shipping Info</Link></li>
            <li><Link to="/returns" className="hover:underline">Returns</Link></li>
            <li><Link to="/contact-us" className="hover:underline">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold tracking-wider uppercase mb-4">COMPANY</h4>
          <ul className="space-y-3 text-neutral-200 text-[13px]">
            <li><Link to="/careers" className="hover:underline">Careers</Link></li>
            <li><Link to="/about" className="hover:underline">About</Link></li>
            <li><Link to="/stores" className="hover:underline">Stores</Link></li>
            <li><Link to="/ambassador-program" className="hover:underline">Ambassador Program</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold tracking-wider uppercase mb-4">QUICK LINKS</h4>
          <ul className="space-y-3 text-neutral-200 text-[13px]">
            <li><Link to="/blog" className="hover:underline">Blog</Link></li>
            <li><Link to="/size-guide" className="hover:underline">Size Guide</Link></li>
            <li><Link to="/sitemap" className="hover:underline">Sitemap</Link></li>
            <li><Link to="/gift-cards" className="hover:underline">Gift Cards</Link></li>
            <li><Link to="/gift-card-balance" className="hover:underline">Check Gift Card Balance</Link></li>
          </ul>
        </div>

        <div className="md:col-span-2 lg:col-span-1">

          <h4 className="font-bold tracking-wider uppercase mb-4">
            SIGN UP FOR DISCOUNTS + UPDATES
          </h4>

          <form className="flex bg-white rounded overflow-hidden h-11 mb-3.5">
            <input
              type="text"
              placeholder="Phone Number or Email"
              required
              className="flex-1 min-w-0 px-4 text-[13px] text-black outline-none placeholder:text-neutral-500"
            />

            <button
              type="submit"
              aria-label="Submit"
              className="px-4 text-black hover:bg-neutral-100"
            >
              →
            </button>
          </form>

          <p className="text-[11px] leading-relaxed text-neutral-300 mb-3">
            By signing up for email, you agree to our{" "}
            <Link to="/terms-of-service" className="underline">Terms of Service</Link>
            {" "}and{" "}
            <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
          </p>

          <p className="text-[11px] leading-relaxed text-neutral-300 mb-5">
            By signing up via text, you agree to receive promotional messages.
            Consent is not a condition of purchase. Message and data rates may apply.
            See our{" "}
            <Link to="/terms" className="underline">Terms</Link>
            {" "}and{" "}
            <Link to="/privacy-policy" className="underline">Privacy Policy</Link>.
          </p>

          <div className="flex items-center gap-6 text-lg">

            <Link to="/social/instagram" aria-label="Instagram" className="hover:opacity-75">
              
            </Link>

            <Link to="/social/tiktok" aria-label="TikTok" className="hover:opacity-75">
              
            </Link>

            <Link to="/social/youtube" aria-label="YouTube" className="hover:opacity-75">
            
            </Link>

            <Link to="/social/snapchat" aria-label="Snapchat" className="hover:opacity-75">
              
            </Link>

          </div>
        </div>

      </div>

      <div className="border-t border-neutral-700 py-5 px-6 text-center text-neutral-400">
        <p> 2026 Fashion Store. All Rights Reserved.</p>
      </div>

    </footer>
  );
};

export default Footer;
