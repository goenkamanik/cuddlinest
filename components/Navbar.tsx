"use client";

import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-[99999] px-4 lg:px-6 py-4 lg:py-6">
      {/* Navbar Container */}
      <div className="relative z-[9999] w-[92%] mx-auto bg-[#FDF9F6]/95 backdrop-blur-xl rounded-[32px] border border-[#E9DED5] shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-between px-6 lg:px-10 h-[88px] md:h-[96px] lg:h-[110px]">
          {/* Logo */}
          <div className="flex items-center h-[90px]">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-[70px] lg:h-[95px] w-auto object-contain"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-7 text-[20px] font-medium text-[#5A3421]">
            <li>
              <a href="#home" className="text-[#F08A72]">
                Home
              </a>
            </li>

            <li>
              <a href="#shop" className="hover:text-[#F08A72] transition">
                Shop
              </a>
            </li>

            <li>
              <a href="#new" className="hover:text-[#F08A72] transition">
                New Arrivals
              </a>
            </li>

            <li>
              <a href="#best" className="hover:text-[#F08A72] transition">
                Bestsellers
              </a>
            </li>

            <li className="relative group">
              <button className="flex items-center gap-1 hover:text-[#F08A72] transition">
                About Us
                <ChevronDown size={18} />
              </button>

              <div className="absolute hidden group-hover:block top-10 left-0 min-w-[220px] rounded-2xl bg-white shadow-xl p-3">
                <a
                  href="#story"
                  className="block rounded-xl px-4 py-3 hover:bg-[#FDF4EE]"
                >
                  Our Story
                </a>

                <a
                  href="#mission"
                  className="block rounded-xl px-4 py-3 hover:bg-[#FDF4EE]"
                >
                  Mission
                </a>
              </div>
            </li>

            <li>
              <a href="#contact" className="hover:text-[#F08A72] transition">
                Contact
              </a>
            </li>
          </ul>

          {/* Hamburger */}
          <button
            type="button"
            aria-label="Toggle Menu"
            className="lg:hidden relative z-[10000] flex items-center justify-center text-[#6B3E26] p-3"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={34} /> : <Menu size={34} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-[9999] mt-4 w-[92%] mx-auto rounded-[28px] bg-[#FDF9F6]/95 backdrop-blur-xl border border-[#E9DED5] shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
          <div className="flex flex-col px-8 py-8 text-[#5A3421] text-lg font-medium">
            <a href="#home" className="py-4 border-b border-[#EFE3DA]">
              Home
            </a>

            <a href="#shop" className="py-4 border-b border-[#EFE3DA]">
              Shop
            </a>

            <a href="#new" className="py-4 border-b border-[#EFE3DA]">
              New Arrivals
            </a>

            <a href="#best" className="py-4 border-b border-[#EFE3DA]">
              Bestsellers
            </a>

            <a href="#about" className="py-4 border-b border-[#EFE3DA]">
              About Us
            </a>

            <a href="#contact" className="py-4">
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
