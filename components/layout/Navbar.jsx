'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiSearch, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 w-full">
      <div className="bg-green-700 text-white text-xs text-center py-1 px-4 truncate">
        India's #1 Printing &amp; Customization Marketplace
      </div>
      <div className="max-w-7xl mx-auto px-3 py-3">
        <div className="flex items-center gap-2 min-w-0">
          <Link href="/" className="flex-shrink-0">
            <div className="flex items-center gap-1">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-sm">PM</span>
              </div>
              <span className="text-lg font-bold text-gray-800 hidden sm:block">PrintMart</span>
            </div>
          </Link>

          <form onSubmit={handleSearch} className="flex-1 min-w-0">
            <div className="flex border-2 border-green-500 rounded overflow-hidden">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="flex-1 min-w-0 px-3 py-2 text-sm outline-none"
              />
              <button type="submit" className="bg-green-600 px-3 py-2 text-white hover:bg-green-700 flex-shrink-0">
                <FiSearch size={16} />
              </button>
            </div>
          </form>

          <nav className="hidden md:flex items-center gap-4 text-sm flex-shrink-0">
            <Link href="/products" className="text-gray-600 hover:text-green-600 font-medium">Products</Link>
            <Link href="/offers" className="text-orange-600 hover:text-orange-700 font-medium">🔥 Offers</Link>
            <Link href="/compare" className="text-gray-600 hover:text-green-600 font-medium">Compare</Link>
            <Link href="/suppliers" className="text-gray-600 hover:text-green-600 font-medium">Suppliers</Link>
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-1 text-gray-700 hover:text-green-600"
                >
                  <FiUser size={18} />
                  <span className="font-medium">{(user.name || '').split(' ')[0] || 'User'}</span>
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-10">
                    <Link href="/dashboard" onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">Dashboard</Link>
                    {user.role === 'seller' && (
                      <Link href="/dashboard/products" onClick={() => setUserMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">My Products</Link>
                    )}
                    <Link href="/dashboard/inquiries" onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">Inquiries</Link>
                    <Link href="/dashboard/saved" onClick={() => setUserMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50">Saved Products</Link>
                    <hr className="my-1" />
                    <button onClick={() => { logout(); setUserMenuOpen(false); router.push('/'); }}
                      className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-2">
                <Link href="/login" className="btn-secondary text-sm py-1.5 px-3">Login</Link>
                <Link href="/register" className="btn-primary text-sm py-1.5 px-3">Register</Link>
              </div>
            )}
          </nav>

          <button className="md:hidden text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-3 space-y-2">
          <Link href="/products" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600">Products</Link>
          <Link href="/offers" onClick={() => setMenuOpen(false)} className="block py-2 text-orange-600 hover:text-orange-700 font-medium">🔥 Offer Zone</Link>
          <Link href="/compare" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600">Compare Prices</Link>
          <Link href="/suppliers" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600">Suppliers</Link>
          {user ? (
            <>
              <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 hover:text-green-600">Dashboard</Link>
              <button onClick={() => { logout(); setMenuOpen(false); }} className="block py-2 text-red-500">Logout</button>
            </>
          ) : (
            <div className="flex gap-2 pt-2">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="btn-secondary flex-1 text-center text-sm">Login</Link>
              <Link href="/register" onClick={() => setMenuOpen(false)} className="btn-primary flex-1 text-center text-sm">Register</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
