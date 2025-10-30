 // src/components/layout/Header.jsx
import { useState } from "react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-dark/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-heading text-primary tracking-wider">
          Neo<span className="text-light">Core</span>
        </h1>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-light">
          <a href="#features" className="hover:text-primary transition">Features</a>
          <a href="#products" className="hover:text-primary transition">Products</a>
          <a href="#reviews" className="hover:text-primary transition">Reviews</a>
          <a href="#contact" className="hover:text-primary transition">Contact</a>
          <button className="bg-primary text-dark px-4 py-2 rounded-xl font-semibold hover:bg-secondary transition">
            Shop Now
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-light focus:outline-none"
        >
          {isOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="absolute top-16 left-0 w-full bg-dark border-t border-gray-700 flex flex-col items-center space-y-4 py-4 md:hidden">
            <a href="#features" className="hover:text-primary transition">Features</a>
            <a href="#products" className="hover:text-primary transition">Products</a>
            <a href="#reviews" className="hover:text-primary transition">Reviews</a>
            <a href="#contact" className="hover:text-primary transition">Contact</a>
            <button className="bg-primary text-dark px-4 py-2 rounded-xl font-semibold hover:bg-secondary transition">
              Shop Now
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
