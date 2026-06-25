'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiSearch, FiArrowRight, FiTruck, FiShield, FiAward, FiUsers, FiClock } from 'react-icons/fi';
import { categoryAPI, productAPI, offerAPI } from '../services/api';
import ProductCard from '../components/products/ProductCard';
import Spinner from '../components/common/Spinner';

const CATEGORY_ICONS = {
  'Business Cards': '🪪',
  'Flex & Banners': '🏷️',
  'Brochures & Flyers': '📄',
  'Stationery': '✏️',
  'Packaging': '📦',
  'Corporate Gifts': '🎁',
  'Promotional Items': '🖊️',
  'Large Format': '🖼️',
  'Labels & Stickers': '🏷️',
  'Books & Calendars': '📅',
};

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [hotOffers, setHotOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  useEffect(() => {
    Promise.all([categoryAPI.getAll(), productAPI.getFeatured()])
      .then(([catRes, prodRes]) => {
        const cats = Array.isArray(catRes.data) ? catRes.data : [];
        const prods = Array.isArray(prodRes.data) ? prodRes.data : [];
        setCategories(cats.slice(0, 10));
        setFeatured(prods);
      })
      .catch(() => {})
      .finally(() => setLoading(false));

    offerAPI.getAll({ limit: 4 })
      .then((r) => setHotOffers(Array.isArray(r.data?.offers) ? r.data.offers.slice(0, 4) : []))
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) router.push(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-600 to-green-700 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            India's #1 B2B Printing Marketplace
          </h1>
          <p className="text-green-100 text-lg mb-8">
            Connect with verified printing suppliers. Get the best prices on business cards, banners, brochures & more.
          </p>
          <form onSubmit={handleSearch} className="flex max-w-2xl mx-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for products, categories, suppliers..."
              className="flex-1 px-5 py-4 text-gray-800 text-base outline-none rounded-l-xl"
            />
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-6 py-4 font-semibold rounded-r-xl flex items-center gap-2 transition-colors">
              <FiSearch size={20} /> Search
            </button>
          </form>
          <p className="text-green-200 text-sm mt-4">
            Trusted by 10,000+ businesses across India
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-10 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">Browse Categories</h2>
            <Link href="/products" className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center gap-1">
              View All <FiArrowRight size={14} />
            </Link>
          </div>
          {loading ? (
            <Spinner />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/products?category=${cat._id}`}
                  className="card p-4 text-center hover:border-green-400 border transition-colors group"
                >
                  <div className="text-3xl mb-2">{CATEGORY_ICONS[cat.name] || '🖨️'}</div>
                  <p className="text-sm font-medium text-gray-700 group-hover:text-green-600">{cat.name}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Hot Offers */}
      {hotOffers.length > 0 && (
        <section className="py-10 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">🔥 Hot Offers</h2>
              <Link href="/offers" className="text-orange-500 hover:text-orange-600 text-sm font-medium flex items-center gap-1">
                View All Offers <FiArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {hotOffers.map((offer) => (
                <Link
                  key={offer._id}
                  href={`/products?keyword=${encodeURIComponent(offer.title)}`}
                  className="card overflow-hidden hover:shadow-md transition-shadow group"
                >
                  {offer.images?.[0] ? (
                    <img src={offer.images[0]} alt={offer.title} className="w-full h-28 object-cover" />
                  ) : (
                    <div className="w-full h-28 bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center">
                      <span className="text-3xl">🏷️</span>
                    </div>
                  )}
                  <div className="p-3">
                    <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">{offer.title}</h3>
                    <p className="text-green-600 font-bold text-sm">₹{offer.offerPrice?.toLocaleString()}</p>
                    {offer.originalPrice && (
                      <p className="text-xs text-gray-400 line-through">₹{offer.originalPrice.toLocaleString()}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-10 px-4 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Featured Products</h2>
              <Link href="/products" className="text-green-600 hover:text-green-700 text-sm font-medium flex items-center gap-1">
                View All <FiArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {featured.slice(0, 10).map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* Trust Signals */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-bold text-gray-800 text-center mb-8">Why PrintMart?</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { icon: <FiShield size={28} />, title: 'Verified Suppliers', desc: '100% verified printing businesses' },
              { icon: <FiAward size={28} />, title: 'Best Prices', desc: 'Compare prices from multiple sellers' },
              { icon: <FiTruck size={28} />, title: 'Fast Delivery', desc: 'Pan-India delivery network' },
              { icon: <FiUsers size={28} />, title: '10,000+ Buyers', desc: 'Trusted by businesses nationwide' },
              { icon: <FiClock size={28} />, title: '24/7 Support', desc: 'WhatsApp support anytime' },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-3">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1">{item.title}</h3>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 px-4 bg-green-600 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-3">Ready to grow your printing business?</h2>
          <p className="text-green-100 mb-6">Join thousands of printing suppliers on PrintMart and reach buyers across India.</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/register?role=seller" className="bg-white text-green-700 font-semibold px-6 py-3 rounded-lg hover:bg-green-50 transition-colors">
              Become a Seller
            </Link>
            <Link href="/products" className="border-2 border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition-colors">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
