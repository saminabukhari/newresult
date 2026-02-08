"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShoppingBag, X, Plus, Minus, Trash2, 
  Instagram, Facebook, Phone, Sparkles, 
  MapPin, Mail, Truck, Star,
  Menu, Heart, Search, ChevronRight, 
  Scissors, Ruler, Play, Send, CheckCircle
} from 'lucide-react';

// --- Types & Interfaces ---
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  img: string;
  sizes: string[];
}

interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

// --- Sample Data ---
const PRODUCTS: Product[] = [
  { id: 1, name: "Ivory Bridal Lehenga", price: 155000, category: 'Bridal', sizes: ['S', 'M', 'L'], img: "https://images.unsplash.com/photo-1594473756659-13b303535451?q=80&w=800" },
  { id: 2, name: "Pastel Rose Gala", price: 45000, category: 'Party Wear', sizes: ['M', 'L', 'XL'], img: "https://images.unsplash.com/photo-1618932260643-eee4a2f652a6?q=80&w=800" },
  { id: 3, name: "Midnight Silk Kaftan", price: 28000, category: 'New Arrivals', sizes: ['S', 'M'], img: "https://images.unsplash.com/photo-1539109132381-31a15b22b8ae?q=80&w=800" },
  { id: 4, name: "Beige Organza Suit", price: 32000, category: 'Casual Wear', sizes: ['S', 'M', 'L', 'XL'], img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800" },
  { id: 5, name: "Crimson Velvet Jora", price: 85000, category: 'Bridal', sizes: ['M', 'L'], img: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?q=80&w=800" },
  { id: 6, name: "Floral Summer Lawn", price: 12000, category: 'Casual Wear', sizes: ['S', 'M', 'L'], img: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800" },
  { id: 7, name: "Kids Silk Sherwani", price: 15000, category: 'Kids Wear', sizes: ['S', 'M'], img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?q=80&w=800" },
  { id: 8, name: "Gold Dust Chiffon", price: 52000, category: 'Party Wear', sizes: ['M', 'L'], img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=800" },
];

export default function SaminaBukhariApp() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  // Prevent Hydration Error
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredProducts = useMemo(() => {
    return activeCategory === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory);
  }, [activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1, selectedSize: 'M' }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  if (!isMounted) return <div className="min-h-screen bg-[#F5F0ED]" />;

  return (
    <div className="min-h-screen bg-[#F5F0ED] text-[#4A4441] font-sans selection:bg-[#E2A9A1] selection:text-white">
      
      {/* --- TOP NAV --- */}
      <nav className="fixed w-full z-[/100] bg-white/80 backdrop-blur-md border-b border-[#E8E2DE] px-6 md:px-12 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Menu className="w-6 h-6 lg:hidden cursor-pointer" onClick={() => setIsMenuOpen(true)} />
          <div className="flex flex-col">
            <h1 className="text-xl md:text-2xl font-serif font-bold tracking-tighter text-[#2D2926]">SAMINA BUKHARI</h1>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#E2A9A1] font-bold">Couture & Luxury Pret</span>
          </div>
        </div>

        <div className="hidden lg:flex gap-8 text-[11px] uppercase tracking-widest font-bold text-[#8C837E]">
          {['Home', 'Bridal', 'Party Wear', 'Custom Order', 'Size Guide', 'About'].map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(' ', '')}`} className="hover:text-[#E2A9A1] transition-colors">{link}</a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <div className="relative cursor-pointer group" onClick={() => setIsCartOpen(true)}>
            <ShoppingBag className="w-5 h-5 group-hover:text-[#E2A9A1] transition" />
            {cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#E2A9A1] text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center px-6 md:px-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Hero Background"
          />
          <div className="absolute inset-0  from-[#F5F0ED] via-[#F5F0ED]/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-2xl">
          <span className="text-[#E2A9A1] text-xs font-bold uppercase tracking-[0.5em] mb-6 block">Designer Collection 2026</span>
          <h2 className="text-6xl md:text-8xl font-serif italic mb-8 text-[#2D2926] leading-none">The Grace of <br/> <span className="not-italic font-bold">Heritage</span></h2>
          <p className="text-[#6B635E] mb-12 text-lg font-light leading-relaxed max-w-md">Experience the pinnacle of Pakistani luxury. Each piece is hand-stitched with love by Samina Bukhari.</p>
          <div className="flex gap-4">
            <button className="bg-[#2D2926] text-white px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-[#E2A9A1] transition-all">Shop Now</button>
            <button className="border border-[#2D2926] text-[#2D2926] px-10 py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-[#2D2926] hover:text-white transition-all">Our Story</button>
          </div>
        </div>
      </section>

      {/* --- CATEGORIES --- */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {['Bridal', 'Formal', 'Casual', 'Accessories'].map((cat, i) => (
            <div key={i} className="group cursor-pointer text-center">
              <div className="aspect-/[4/5] overflow-hidden bg-[#F5F0ED] mb-4">
                <img src={PRODUCTS[i].img} className="w-full h-full object-cover group-hover:scale-110 transition duration-1000" />
              </div>
              <h5 className="text-[11px] font-bold uppercase tracking-widest">{cat}</h5>
            </div>
          ))}
        </div>
      </section>

      {/* --- PRODUCTS --- */}
      <section id="bridal" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h3 className="text-4xl font-serif italic text-[#2D2926]">Featured Pieces</h3>
            <p className="text-[#E2A9A1] text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Discover our best sellers</p>
          </div>
          <div className="flex gap-6 overflow-x-auto pb-2 text-[10px] font-bold uppercase tracking-widest">
            {['All', 'Bridal', 'Party Wear', 'Casual Wear'].map(t => (
              <button key={t} onClick={() => setActiveCategory(t)} className={`whitespace-nowrap ${activeCategory === t ? 'text-[#E2A9A1] border-b border-[#E2A9A1]' : 'text-[#8C837E]'}`}>{t}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {filteredProducts.map((p) => (
            <div key={p.id} className="group">
              <div className="relative aspect-\[3\/4\] mb-6 overflow-hidden bg-white shadow-sm">
                <img src={p.img} className="w-full h-full object-cover group-hover:opacity-90 transition duration-500" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => addToCart(p)} className="w-full bg-white/90 backdrop-blur-sm text-[#2D2926] py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-[#E2A9A1] hover:text-white transition">Add to Bag</button>
                </div>
                <button 
                  onClick={() => setWishlist(prev => prev.includes(p.id) ? prev.filter(id => id !== p.id) : [...prev, p.id])}
                  className="absolute top-4 right-4 p-2 bg-white/50 rounded-full hover:bg-white transition"
                >
                  <Heart className={`w-4 h-4 ${wishlist.includes(p.id) ? 'fill-[#E2A9A1] text-[#E2A9A1]' : 'text-[#2D2926]'}`} />
                </button>
              </div>
              <p className="text-[#E2A9A1] text-[9px] font-bold uppercase mb-1">{p.category}</p>
              <h4 className="text-md font-serif text-[#2D2926]">{p.name}</h4>
              <p className="text-sm font-bold mt-2">PKR {p.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CUSTOM ORDER --- */}
      <section id="customorder" className="py-24 bg-[#E8E2DE]/50 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Scissors className="text-[#E2A9A1] w-12 h-12 mb-6" />
            <h3 className="text-5xl font-serif italic mb-6">Custom <br/> Stitching</h3>
            <p className="text-[#6B635E] mb-8 font-light italic">Can't find your size? We offer bespoke tailoring. Provide your measurements and let our artisans create a masterpiece just for you.</p>
            <div className="space-y-4">
               {['Premium Fabrics', 'Expert Craftsmanship', 'Home Delivery'].map(item => (
                 <div key={item} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest">
                   <CheckCircle className="w-4 h-4 text-[#E2A9A1]" /> {item}
                 </div>
               ))}
            </div>
          </div>
          <form className="bg-white p-10 shadow-xl border border-[#E8E2DE] space-y-4">
            <input type="text" placeholder="Full Name" className="w-full border-b border-[#E8E2DE] py-3 text-sm focus:border-[#E2A9A1] outline-none" />
            <div className="grid grid-cols-2 gap-4">
              <input type="text" placeholder="Chest" className="w-full border-b border-[#E8E2DE] py-3 text-sm focus:border-[#E2A9A1] outline-none" />
              <input type="text" placeholder="Waist" className="w-full border-b border-[#E8E2DE] py-3 text-sm focus:border-[#E2A9A1] outline-none" />
            </div>
            <textarea placeholder="Any specific notes?" className="w-full border-b border-[#E8E2DE] py-3 text-sm focus:border-[#E2A9A1] outline-none h-24" />
            <button className="w-full bg-[#2D2926] text-white py-4 text-[11px] font-bold uppercase tracking-widest hover:bg-[#E2A9A1] transition">Book Appointment</button>
          </form>
        </div>
      </section>

      {/* --- REVIEWS --- */}
      <section className="py-24 px-6 text-center">
        <h3 className="text-3xl font-serif italic mb-16">Client Diaries</h3>
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {[1,2,3].map(i => (
            <div key={i} className="flex flex-col items-center">
              <div className="flex gap-1 mb-4 text-[#E2A9A1]">
                {[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}
              </div>
              <p className="text-sm italic text-[#6B635E] mb-6 leading-relaxed">"The quality of the fabric and the precision of the stitching exceeded my expectations. Samina Bukhari is now my go-to designer."</p>
              <span className="text-[10px] font-bold uppercase tracking-widest">— Ayesha Khan</span>
            </div>
          ))}
        </div>
      </section>

      {/* --- CART SIDEBAR --- */}
      <div className={`fixed right-0 top-0 h-full w-full md\:w-\[450px\] bg-white z-[200/] shadow-2xl transition-transform duration-500 ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 flex flex-col h-full">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-2xl font-serif italic">Your Bag</h2>
            <X className="cursor-pointer hover:rotate-90 transition" onClick={() => setIsCartOpen(false)} />
          </div>
          <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
            {cart.length === 0 ? (
              <div className="text-center py-20 text-[#8C837E] italic">Bag is empty</div>
            ) : (
              cart.map(item => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.img} className="w-20 h-24 object-cover bg-[#F5F0ED]" />
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h4 className="text-[10px] font-bold uppercase">{item.name}</h4>
                      <Trash2 className="w-4 h-4 text-gray-400 cursor-pointer" onClick={() => setCart(prev => prev.filter(i => i.id !== item.id))} />
                    </div>
                    <p className="text-xs text-[#E2A9A1] font-bold mt-1">PKR {item.price.toLocaleString()}</p>
                    <div className="flex items-center gap-4 mt-4">
                      <Minus className="w-3 h-3 cursor-pointer" onClick={() => updateQty(item.id, -1)} />
                      <span className="text-xs">{item.quantity}</span>
                      <Plus className="w-3 h-3 cursor-pointer" onClick={() => updateQty(item.id, 1)} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          {cart.length > 0 && (
            <div className="pt-8 border-t border-[#E8E2DE]">
              <div className="flex justify-between mb-6">
                <span className="text-xs font-bold uppercase text-[#8C837E]">Total</span>
                <span className="text-xl font-bold">PKR {totalPrice.toLocaleString()}</span>
              </div>
              <button className="w-full bg-[#2D2926] text-white py-5 text-[11px] font-bold uppercase tracking-widest">Checkout</button>
            </div>
          )}
        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-[#E8E2DE] py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-serif font-bold mb-6">SAMINA BUKHARI</h2>
            <p className="text-xs text-[#8C837E] leading-relaxed max-w-sm mb-8 italic">Redefining Pakistani luxury. Every piece is a story of heritage, handpicked and refined by Samina Bukhari.</p>
            <div className="flex gap-6">
              <Instagram className="w-5 h-5 cursor-pointer hover:text-[#E2A9A1]" />
              <Facebook className="w-5 h-5 cursor-pointer hover:text-[#E2A9A1]" />
              <Phone className="w-5 h-5 cursor-pointer hover:text-[#E2A9A1]" />
            </div>
          </div>
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-6">Collections</h5>
            <ul className="text-xs space-y-4 text-[#8C837E]">
              <li className="hover:text-[#E2A9A1] cursor-pointer">Bridal Wear</li>
              <li className="hover:text-[#E2A9A1] cursor-pointer">Luxury Pret</li>
              <li className="hover:text-[#E2A9A1] cursor-pointer">Custom Order</li>
              <li className="hover:text-[#E2A9A1] cursor-pointer">Size Guide</li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] font-bold uppercase tracking-widest mb-6">Contact</h5>
            <ul className="text-xs space-y-4 text-[#8C837E]">
              <li className="flex items-center gap-2"><Mail className="w-4 h-4"/> contact@saminabukhari.com</li>
              <li className="flex items-center gap-2"><MapPin className="w-4 h-4"/> Lahore, Pakistan</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[#E8E2DE] text-center">
          <p className="text-[9px] font-bold uppercase tracking-widest text-[#8C837E]">© 2026 SAMINA BUKHARI BOUTIQUE. ALL RIGHTS RESERVED.</p>
        </div>
      </footer>

      {/* WhatsApp Floating */}
      <a href="https://wa.me/yournumber" className="fixed bottom-8 right-8 bg-[#25D366] p-4 rounded-full shadow-lg z-[90/] hover:scale-110 transition">
        <Phone className="text-white w-6 h-6" />
      </a>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #E2A9A1; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}