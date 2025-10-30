"use client"
import { usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';

const Admin_Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const pathname = usePathname();
  
    const adminlinks=[
        { name: "Dashboard", href: "/admin" },
          { name: "Post Project", href: "/admin/post_project" },
          { name: "Post Image", href: "/admin/post_image" },
          { name: "Post Information", href: "/contact" },
          { name: "Home Page", href: "/" },
       ]
        // Detect screen size (responsive check)
        useEffect(() => {
          const handleResize = () => setIsMobile(window.innerWidth < 768);
          handleResize();
          window.addEventListener("resize", handleResize);
          return () => window.removeEventListener("resize", handleResize);
        }, []);
    return (
        <header className="fixed top-0 left-0 w-full bg-white  z-50 border-b border-gray-200">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold text-blue-600">
            Lokman Hakim
          </Link>
  
          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 text-base font-medium">
            {adminlinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`hover:text-blue-500 transition ${
                    pathname === link.href
                      ? "text-blue-600 font-bold underline"
                      : "text-gray-800"
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
  
          {/* Mobile Menu Button */}
          {isMobile && (
            <button
              className="md:hidden text-2xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          )}
        </nav>
  
        {/* Overlay for mobile */}
        <div
          className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
            menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={() => setMenuOpen(false)}
        ></div>
  
        {/* Mobile Sidebar */}
        <div
          className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          } md:hidden`}
        >
          <div className="p-6 flex flex-col space-y-6">
            <h2 className="font-bold text-blue-600 mb-4">
              Lokman Hakim
            </h2>
            {adminlinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block  hover:text-blue-500 transition ${
                  pathname === link.href
                    ? "text-blue-600 underline"
                    : "text-gray-800"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </header>
    );
};

export default Admin_Navbar;