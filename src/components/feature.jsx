import React from 'react';
import Image from 'next/image';

export default function FeaturesSection() {
  const featuredBooks = [
    { 
      id: 1, 
      title: 'THE SILENT FOREST', 
      author: 'AUTHOR FOREST', 
      img: 'https://images.unsplash.com/photo-1511497584788-876760111969?w=600&q=80' 
    },
    { 
      id: 2, 
      title: 'SPACE CHRONICLES', 
      author: 'AUTHORY BROWN', 
      img: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&q=80' 
    },
    { 
      id: 3, 
      title: 'HISTORY OF ART', 
      author: 'AUTHOR K. COVTON', 
      img: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&q=80' 
    },
  ];

  const librarians = [
    { id: 1, name: 'Sarah Jones', role: 'Chief Curator', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150' },
    { id: 2, name: 'Michael Brown', role: 'History Expert', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150' },
    { id: 3, name: 'Emily Davis', role: 'Media Archivist', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150' },
  ];

  const categories = [
    { name: 'Fiction', count: '1.2k Books', icon: '📖' },
    { name: 'Sci-Fi', count: '850 Books', icon: '🚀' },
    { name: 'History', count: '430 Books', icon: '⏳' }
  ];

  return (
    <div className="w-full bg-primary py-16 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* ================= LEFT SIDE: FEATURED BOOKS ================= */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center space-x-3 border-b border-white/5 pb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-accent shadow-[0_0_10px_#F59E0B]"></span>
            <h2 className="text-xl font-poppins font-extrabold text-white tracking-tight uppercase">
              Featured Books
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {featuredBooks.map((book) => (
              <div 
                key={book.id} 
                className="relative p-6 rounded-2xl h-80 grid grid-rows-[auto_1fr_auto] border border-white/5 hover:border-accent/40 hover:scale-[1.03] shadow-premium smooth-transition cursor-pointer group overflow-hidden" >
                {/* Next.js Optimized Background Image */}
                <Image 
                  src={book.img}
                  alt={book.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                  priority={book.id === 1}
                  className="object-cover group-hover:scale-105 smooth-transition z-0"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/80 group-hover:via-slate-950/60 smooth-transition z-10"></div>

                {/* Top Row */}
                <div className="relative flex justify-between items-start border-b border-white/10 pb-2 z-20">
                  <span className="text-[10px] uppercase tracking-widest text-accent font-poppins font-bold">Premium Edition</span>
                  <span className="text-[10px] text-success font-medium bg-success/10 px-2 py-0.5 rounded-md backdrop-blur-sm">Available</span>
                </div>
                
                {/* Middle Row */}
                <div className="relative flex flex-col justify-center space-y-1 z-20">
                  <h3 className="font-poppins font-bold tracking-wide text-md text-slate-100 group-hover:text-accent smooth-transition leading-snug">
                    {book.title}
                  </h3>
                  <p className="text-[10px] text-slate-400 tracking-widest uppercase font-light">{book.author}</p>
                </div>

                {/* Bottom Row */}
                <div className="relative space-y-2 pt-4 z-20">
                  <div className="bg-white/10 h-1 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-amber-500 to-accent h-full w-1/2"></div>
                  </div>
                  <div className="text-[9px] text-slate-500 text-right font-mono">ID: 00{book.id}xF</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= RIGHT SIDE: SIDEBAR ================= */}
        <div className="grid grid-cols-1 gap-10 content-start">
          
          {/* TOP LIBRARIANS */}
          <div className="space-y-5">
            <div className="border-b border-white/5 pb-3">
              <h2 className="text-xl font-poppins font-extrabold text-white tracking-tight uppercase">
                Top Librarians
              </h2>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              {librarians.map((lib) => (
                <div key={lib.id} className="grid grid-rows-[auto_auto_auto] justify-items-center text-center group cursor-pointer">
                  {/* Next.js Avatar Image Container */}
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/10 ring-4 ring-secondary group-hover:border-accent group-hover:ring-accent/20 shadow-lg smooth-transition shrink-0>">
                    <Image 
                      src={lib.img}
                      alt={lib.name}
                      fill
                      sizes="64px"
                      className="object-cover grayscale group-hover:grayscale-0 smooth-transition"
                    />
                  </div>
                  <h3 className="font-poppins font-semibold text-slate-200 text-xs mt-3 group-hover:text-accent smooth-transition truncate w-full">
                    {lib.name}
                  </h3>
                  <p className="text-[10px] text-slate-500 font-light truncate w-full">{lib.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* POPULAR CATEGORIES */}
          <div className="space-y-5">
            <div className="border-b border-white/5 pb-3">
              <h2 className="text-xl font-poppins font-extrabold text-white tracking-tight uppercase">
                Popular Categories
              </h2>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              {categories.map((cat) => (
                <button 
                  key={cat.name} 
                  className="bg-secondary hover:bg-accent text-slate-300 hover:text-primary border border-white/5 hover:border-accent p-4 rounded-xl grid grid-rows-[auto_auto] items-center justify-items-center gap-1.5 shadow-md smooth-transition group"
                >
                  <span className="text-xl group-hover:scale-110 smooth-transition">{cat.icon}</span>
                  <div className="text-center">
                    <p className="font-poppins font-bold text-xs tracking-wider uppercase text-white group-hover:text-primary smooth-transition">{cat.name}</p>
                    <p className="text-[9px] text-slate-500 group-hover:text-primary/70 font-light smooth-transition">{cat.count}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}