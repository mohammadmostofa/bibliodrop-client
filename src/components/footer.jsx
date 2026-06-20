"use client"
import React from 'react';
import Link from 'next/link';
// React Icons থেকে প্রয়োজনীয় আইকনগুলো ইমপোর্ট করা হলো
import { FaFacebookF, FaTwitter, FaInstagram, FaRegEnvelope } from 'react-icons/fa';
import { HiOutlineBookOpen } from 'react-icons/hi2';
import { FiChevronRight } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="w-full bg-slate-950 text-slate-400 border-t border-white/5 font-sans">
      
      {/* BRAND HEADER BANNER */}
      <div className="w-full bg-gradient-to-r from-slate-950 via-secondary/20 to-slate-950 py-6 border-b border-white/5 text-center">
        <h2 className="text-2xl font-poppins font-black tracking-widest text-white uppercase flex items-center justify-center gap-2">
          <HiOutlineBookOpen className="w-6 h-6 text-accent" /> BIBLIODROP
        </h2>
        <p className="text-xs text-accent uppercase tracking-widest font-medium mt-1">
          Your Local Library, Delivered
        </p>
      </div>

      {/* MAIN FOOTER GRID */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* COL 1: ABOUT & SOCIALS */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <h3 className="text-sm font-poppins font-bold uppercase tracking-wider text-white">
              BiblioDrop
            </h3>
          </div>
          <p className="text-sm font-light leading-relaxed text-slate-400">
            Your trusted online book delivery platform for readers and libraries. Connecting communities with endless knowledge.
          </p>
          {/* React Icons দিয়ে ব্র্যান্ড ফেসবুক, টুইটার ও ইন্সটাগ্রাম লোগো */}
          <div className="flex items-center space-x-4 pt-2">
            <Link href="#" className="hover:text-accent smooth-transition"><FaFacebookF className="w-4 h-4" /></Link>
            <Link href="#" className="hover:text-accent smooth-transition"><FaTwitter className="w-4 h-4" /></Link>
            <Link href="#" className="hover:text-accent smooth-transition"><FaInstagram className="w-4 h-4" /></Link>
          </div>
        </div>

        {/* COL 2: QUICK LINKS */}
        <div className="space-y-4">
          <h3 className="text-sm font-poppins font-bold uppercase tracking-wider text-white border-b border-white/5 pb-2">
            Quick Links
          </h3>
          <ul className="grid grid-cols-2 gap-2 text-sm font-light">
            {['Home', 'Browse Books', 'Dashboard', 'About Us', 'Contact', 'Privacy'].map((link) => (
              <li key={link}>
                <Link 
                  href={`/${link.toLowerCase().replace(' ', '-')}`} 
                  className="hover:text-accent smooth-transition flex items-center gap-1 group"
                >
                  <FiChevronRight className="w-3 h-3 text-slate-600 group-hover:text-accent group-hover:translate-x-0.5 smooth-transition shrink-0" />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COL 3: CATEGORIES */}
        <div className="space-y-4">
          <h3 className="text-sm font-poppins font-bold uppercase tracking-wider text-white border-b border-white/5 pb-2">
            Categories
          </h3>
          <ul className="grid grid-cols-2 gap-2 text-sm font-light">
            {['Fiction', 'Academic', 'Sci-Fi', 'History', 'Biography', 'Novels'].map((cat) => (
              <li key={cat}>
                <Link 
                  href={`/categories/${cat.toLowerCase()}`} 
                  className="hover:text-accent smooth-transition flex items-center gap-1 group"
                >
                  <FiChevronRight className="w-3 h-3 text-slate-600 group-hover:text-accent group-hover:translate-x-0.5 smooth-transition shrink-0" />
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COL 4: NEWSLETTER */}
        <div className="space-y-4">
          <h3 className="text-sm font-poppins font-bold uppercase tracking-wider text-white border-b border-white/5 pb-2">
            Newsletter
          </h3>
          <p className="text-sm font-light leading-relaxed text-slate-400">
            Stay updated with new books, literature arrivals, and premium platform offers.
          </p>
          
          <form onSubmit={(e) => e.preventDefault()} className="space-y-2 pt-1">
            <div className="relative flex items-center">
              <FaRegEnvelope className="absolute left-3 w-4 h-4 text-slate-600" />
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-secondary border border-white/10 focus:border-accent text-slate-200 placeholder-slate-600 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none smooth-transition"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-accent hover:bg-amber-500 text-primary font-poppins font-bold text-xs uppercase tracking-widest py-2.5 rounded-lg shadow-md transition-all duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>

      </div>

      {/* BOTTOM COPYRIGHT BANNER */}
      <div className="w-full border-t border-white/5 bg-slate-950/60 py-4 text-center text-xs text-slate-600 font-mono">
        <p>&copy; {new Date().getFullYear()} BIBLIODROP Engine. All Rights Reserved.</p>
      </div>

    </footer>
  );
}