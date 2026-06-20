"use client"
import React, { useState, useEffect } from 'react';
// পরিবর্তন: 'framer-motion'-এর জায়গায় শুধু 'motion' হবে
import { motion, AnimatePresence } from 'motion/react'; 

export default function BannerPage() {
  const sliderData = [
    {
      id: 1,
      title: "Your Local Library, Delivered Globally",
      subtitle: "Welcome to the Ultimate Literary Haven",
      desc: "Immerse yourself in thousands of curated premium editions, timeless fiction, and rare historical papers.",
      img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&q=80"
    },
    {
      id: 2,
      title: "Discover Forgotten Realms & Stories",
      subtitle: "Sci-Fi & Fantasy Collection",
      desc: "Explore distant galaxies and magical worlds with our massive collection of science fiction and fantasy literature.",
      img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=1600&q=80"
    },
    {
      id: 3,
      title: "Unlock Knowledge From The Past",
      subtitle: "History & Biography Archive",
      desc: "Step through the halls of time. Read certified historical documents and deeply researched biographies.",
      img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1600&q=80"
    },
    {
      id: 4,
      title: "Fuel Your Creativity & Artistic Mind",
      subtitle: "Art & Design Premium Gallery",
      desc: "From classical renaissance paintings to modern minimalist architecture—find inspiration in every page.",
      img: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=1600&q=80"
    },
    {
      id: 5,
      title: "Quiet Spaces For Deep Minds",
      subtitle: "Research & Academic Journals",
      desc: "Access peer-reviewed studies, global statistics, and academic textbooks for your next big breakthrough.",
      img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&q=80"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0); 

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev === sliderData.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev === 0 ? sliderData.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 6000);
    return () => clearInterval(slideInterval);
  }, [currentSlide]);

  const slideVariants = {
    enter: (dir) => ({
      x: dir > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (dir) => ({
      zIndex: 0,
      x: dir < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (custom) => ({
      opacity: 1,
      y: 0,
      transition: { delay: custom * 0.2, duration: 0.6, ease: "easeOut" }
    })
  };

  return (
    <div className="min-h-[calc(100vh-76px)] bg-primary flex flex-col justify-center font-sans text-slate-100 overflow-hidden">
      
      <div className="relative h-[85vh] md:h-[90vh] w-full flex items-center justify-center overflow-hidden">
        
        {/* Background Image Slider */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.5 }
            }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${sliderData[currentSlide].img}')` }}
          />
        </AnimatePresence>

        {/* Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/90 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
        
        {/* Content Box */}
        <div className="relative z-20 text-center max-w-3xl mx-auto px-6 space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="space-y-6"
            >
              <motion.span 
                custom={1}
                variants={textVariants}
                className="inline-block text-accent font-poppins font-semibold tracking-widest text-xs uppercase bg-accent/10 px-4 py-1.5 rounded-full border border-accent/20"
              >
                {sliderData[currentSlide].subtitle}
              </motion.span>
              
              <motion.h1 
                custom={2}
                variants={textVariants}
                className="text-4xl md:text-6xl font-poppins font-black text-slate-100 tracking-tight leading-tight uppercase drop-shadow-md"
              >
                {sliderData[currentSlide].title.split(',')[0]} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-accent">
                  {sliderData[currentSlide].title.split(',')[1] || ''}
                </span>
              </motion.h1>
              
              <motion.p 
                custom={3}
                variants={textVariants}
                className="text-slate-400 text-sm md:text-base max-w-xl mx-auto font-light leading-relaxed min-h-[48px]"
              >
                {sliderData[currentSlide].desc}
              </motion.p>

              <motion.div 
                custom={4}
                variants={textVariants}
                className="pt-4 flex flex-col sm:flex-row justify-center items-center gap-4"
              >
                <button className="w-full sm:w-auto bg-accent hover:bg-amber-400 text-primary font-poppins font-bold px-10 py-4 rounded-md shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] transition-all uppercase tracking-widest text-xs duration-300 transform hover:-translate-y-0.5">
                  Browse Books
                </button>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Arrow Controls */}
        <button onClick={prevSlide} className="absolute left-6 top-1/2 -translate-y-1/2 bg-slate-900/40 hover:bg-accent text-slate-300 hover:text-primary border border-white/5 w-12 h-12 flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 backdrop-blur-sm group z-30">
          <span className="transform group-hover:-translate-x-0.5 transition-transform text-lg">❮</span>
        </button>
        
        <button onClick={nextSlide} className="absolute right-6 top-1/2 -translate-y-1/2 bg-slate-900/40 hover:bg-accent text-slate-300 hover:text-primary border border-white/5 w-12 h-12 flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 backdrop-blur-sm group z-30">
          <span className="transform group-hover:translate-x-0.5 transition-transform text-lg">❯</span>
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-30">
          {sliderData.map((_, index) => (
            <span 
              key={index}
              onClick={() => {
                setDirection(index > currentSlide ? 1 : -1);
                setCurrentSlide(index);
              }}
              className={`cursor-pointer h-1.5 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'w-8 bg-accent' : 'w-2 bg-slate-600 hover:bg-slate-400'
              }`}
            ></span>
          ))}
        </div>
      </div>

    </div>
  );  
}