"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "./data/products";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  FileText,
  Heart
} from "lucide-react";
import content from "./data/content.json";

export default function Home() {
  const { heroSlides, welcome, productsCarousel } = content.home;

  // 1. Top Image Carousel State
  const [heroIndex, setHeroIndex] = useState(0);

  // Auto-play top carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handleNextHero = () => {
    setHeroIndex((prev) => (prev + 1) % heroSlides.length);
  };

  const handlePrevHero = () => {
    setHeroIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  // 2. Product Carousel Responsive State
  const [itemsPerView, setItemsPerView] = useState(3);
  const [productIndex, setProductIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    handleResize(); // run on mount
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-play product carousel
  useEffect(() => {
    const maxIndex = Math.max(0, products.length - itemsPerView);
    if (maxIndex === 0) return;
    const timer = setInterval(() => {
      setProductIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [itemsPerView]);

  const maxProductIndex = Math.max(0, products.length - itemsPerView);
  const clampedProductIndex = Math.min(productIndex, maxProductIndex);

  const handleNextProduct = () => {
    setProductIndex((prev) => (prev >= maxProductIndex ? 0 : prev + 1));
  };

  const handlePrevProduct = () => {
    setProductIndex((prev) => (prev === 0 ? maxProductIndex : prev - 1));
  };

  return (
    <div className="flex flex-col w-full bg-slate-55/50 pb-16">

      {/* SECTION 1: Top Image Carousel */}
      <section className="relative h-[460px] sm:h-[550px] lg:h-[620px] w-full overflow-hidden bg-slate-900 border-b border-slate-100">

        {/* Slides */}
        {heroSlides.map((slide, idx) => {
          const isActive = idx === heroIndex;
          return (
            <div
              key={idx}
              className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
            >
              {/* Background Slide Image */}
              <Image
                src={slide.img}
                alt={slide.title}
                fill
                priority={idx === 0}
                className="object-cover brightness-[0.45] w-full h-full transition-transform duration-[6000ms] scale-105"
                style={{ transform: isActive ? "scale(1)" : "scale(1.05)" }}
              />

              {/* Slide Content Overlays */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-3xl space-y-6 text-left text-white animate-fade-in">
                    <span className="inline-block px-3 py-1.5 rounded-lg bg-blue-600 text-xs font-bold uppercase tracking-wider">
                      {slide.tag}
                    </span>
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-slate-100">
                      {slide.title}
                    </h1>
                    <p className="text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-xl">
                      {slide.desc}
                    </p>
                    <div className="pt-2">
                      <Link
                        href="/products"
                        className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all duration-200 hover:translate-y-[-1px] shadow-sm shadow-blue-500/25"
                      >
                        Explore Catalog
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Carousel Arrows */}
        <button
          onClick={handlePrevHero}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors border border-white/10 backdrop-blur-sm cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={handleNextHero}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors border border-white/10 backdrop-blur-sm cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2.5 z-20">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setHeroIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all cursor-pointer ${idx === heroIndex ? "bg-blue-600 w-8" : "bg-white/40 hover:bg-white/60"
                }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* SECTION 2: Welcome Section */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Column: Heading and Stats (5/12 width) */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100">
                {welcome.tag}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight pt-2">
                {welcome.title}
              </h2>
              <p className="text-slate-650 text-sm leading-relaxed">
                {welcome.desc}
              </p>

              {/* Small Stats Dashboard */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-150">
                {welcome.stats.map((stat, idx) => (
                  <div key={idx}>
                    <span className="block text-2xl font-bold text-slate-900">{stat.value}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Our Product Carousel */}
      <section className="py-20 bg-slate-55/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header & Slider Navigation */}
          <div className="flex justify-between items-end mb-10">
            <div className="space-y-2">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
                {productsCarousel.tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {productsCarousel.title}
              </h3>
            </div>

            {/* Slider arrows */}
            <div className="flex gap-2.5">
              <button
                onClick={handlePrevProduct}
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-650 transition-colors shadow-sm cursor-pointer"
                aria-label="Slide products left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextProduct}
                className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-blue-650 transition-colors shadow-sm cursor-pointer"
                aria-label="Slide products right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Carousel Viewport */}
          <div className="overflow-hidden relative w-full -mx-3 px-3">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{
                transform: `translateX(-${clampedProductIndex * (100 / itemsPerView)}%)`,
                width: "100%"
              }}
            >
              {products.map((product) => {
                // Calculate responsive width
                const cardWidthClass =
                  itemsPerView === 3
                    ? "w-1/3"
                    : itemsPerView === 2
                      ? "w-1/2"
                      : "w-full";

                return (
                  <div
                    key={product.id}
                    className={`shrink-0 ${cardWidthClass} px-3`}
                  >
                    <div className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-slate-350 transition-all duration-300 h-full">
                      <div>
                        {/* Stylized Box Header */}
                        <div className={`h-40 bg-gradient-to-tr ${product.colorTheme.primary} p-5 flex flex-col justify-between text-white relative overflow-hidden`}>
                          <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/10 rounded-full blur-xl translate-x-4 translate-y-4" />
                          <div className="flex justify-between items-start">
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/15 backdrop-blur-sm border border-white/10">
                              {product.category}
                            </span>
                            <Heart className="w-4.5 h-4.5 text-white/80 hover:text-white cursor-pointer" />
                          </div>
                          <div>
                            <h4 className="text-xl font-bold tracking-tight">{product.name}</h4>
                            <p className="text-[10px] text-white/80 font-medium truncate mt-0.5">{product.genericName}</p>
                          </div>
                        </div>

                        {/* Info Body */}
                        <div className="p-5 space-y-3.5">
                          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                            {product.shortDescription}
                          </p>

                          <div className="space-y-1.5 pt-1.5 border-t border-slate-100">
                            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-700">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{product.specifications.routeOfAdministration} Administration</span>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-700">
                              <FileText className="w-3.5 h-3.5 text-blue-650 shrink-0" />
                              <span>{product.specifications.regulatoryStatus}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* CTA Details Button */}
                      <div className="p-5 pt-0">
                        <Link
                          href={`/products/${product.id}`}
                          className="w-full inline-flex items-center justify-center px-4 py-2 rounded-xl bg-slate-55 hover:bg-blue-50 hover:text-blue-750 text-slate-700 text-xs font-semibold border border-slate-200 hover:border-blue-150 transition-all duration-200 gap-1"
                        >
                          View Full Specifications
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxProductIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setProductIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${idx === clampedProductIndex ? "bg-blue-650 w-5" : "bg-slate-300 hover:bg-slate-400"
                  }`}
                aria-label={`Go to slide page ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
