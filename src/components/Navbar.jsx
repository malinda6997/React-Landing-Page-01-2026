import { useState } from "react";
import { Menu, X } from "lucide-react"; // Added X here

export default function Navbar() {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-900/20 backdrop-blur-sm ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-1 group cursor-pointer">
            <img src="/logo.png" alt="Logo" className="h-6 w-6 sm:w-8 sm:h-8" />
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-white">Code</span>
              <span className="text-blue-500">Lanka</span>
            </span>
          </div>

          {/* Desktop Navigation Links - hidden on mobile, flex on md+ */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Features
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Testimonials
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white focus:outline-none"
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
          >
            {mobileMenuIsOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in animate-in-from-top duration-300">
          <div className="flex flex-col space-y-4 px-4 py-6">
            <a
              href="#"
              className="text-gray-300 hover:text-white text-lg font-medium border-b border-white/5 pb-2"
              onClick={() => setMobileMenuIsOpen(false)}
            >
              Features
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white text-lg font-medium border-b border-white/5 pb-2"
              onClick={() => setMobileMenuIsOpen(false)}
            >
              Pricing
            </a>
            <a
              href="#"
              className="text-gray-300 hover:text-white text-lg font-medium"
              onClick={() => setMobileMenuIsOpen(false)}
            >
              Testimonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
