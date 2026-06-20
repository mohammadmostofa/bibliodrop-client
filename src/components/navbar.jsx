"use client"
import React, { useState } from 'react';

const Navbar = () => {
  // মোবাইল মেনু ওপেন/ক্লোজ করার স্টেট
  const [isOpen, setIsOpen] = useState(false);
  
  // একটিভ লিংক ট্র্যাক করার জন্য স্টেট (ডিফল্ট হিসেবে '#home' দেওয়া)
  const [activeLink, setActiveLink] = useState('#home');

  // নেভিগেশন আইটেমগুলোর লিস্ট (কোড ছোট এবং ডাইনামিক করার জন্য)
  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Browse Books', href: '#browse' },
    { name: 'Dashboard', href: '#dashboard' },
    { name: 'Login', href: '#login' },
  ];

  const handleLinkClick = (href) => {
    setActiveLink(href); // ক্লিক করা লিংকটিকে একটিভ সেট করবে
    setIsOpen(false);    // মোবাইল মেনু বন্ধ করবে
  };

  return (
    <nav className="bg-slate-950/75 backdrop-blur-md border-b border-slate-800/50 shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <div className="flex items-center space-x-3 cursor-pointer group">
          <svg 
            className="w-8 h-8 text-amber-500 group-hover:text-amber-400 transition-colors duration-300 drop-shadow-[0_0_8px_rgba(245,158,11,0.3)]" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path>
          </svg>
          <span className="text-xl font-bold text-slate-100 tracking-wide uppercase">
            Local <span className="text-amber-500 block text-xs -mt-1 font-semibold tracking-widest">Library</span>
          </span>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8 font-medium">
          {navItems.map((item) => {
            const isActive = activeLink === item.href;
            
            // Login বাটনের জন্য আলাদা স্পেশাল ডিজাইন
            if (item.name === 'Login') {
              return (
                <a 
                  key={item.href}
                  href={item.href} 
                  onClick={() => handleLinkClick(item.href)}
                  className={`px-4 py-1.5 border rounded-md transition-all duration-300 ${
                    isActive 
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]' 
                      : 'border-amber-500/40 text-amber-500 hover:bg-amber-500 hover:text-slate-950'
                  }`}
                >
                  {item.name}
                </a>
              );
            }

            // সাধারণ লিংকগুলোর ডিজাইন
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleLinkClick(item.href)}
                className={`transition-all duration-300 relative py-1 ${
                  isActive 
                    ? 'text-amber-500 font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-amber-500' 
                    : 'text-slate-300 hover:text-amber-400'
                }`}
              >
                {item.name}
              </a>
            );
          })}
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            type="button" 
            className="text-slate-300 hover:text-amber-500 focus:outline-none p-1 transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`${isOpen ? 'max-h-64 opacity-100 py-4' : 'max-h-0 opacity-0 overflow-hidden py-0'} md:hidden bg-slate-950/90 backdrop-blur-md border-t border-slate-800/60 px-6 space-y-3 transition-all duration-300 ease-in-out`}>
        {navItems.map((item) => {
          const isActive = activeLink === item.href;
          return (
            <a 
              key={item.href}
              href={item.href} 
              onClick={() => handleLinkClick(item.href)}
              className={`block font-medium py-1 transition-colors duration-200 ${
                isActive ? 'text-amber-500 font-semibold pl-2 border-l-2 border-amber-500' : 'text-slate-300 hover:text-amber-400'
              }`}
            >
              {item.name}
            </a>
          );
        })}
      </div>
    </nav>
  );
};

export default Navbar;