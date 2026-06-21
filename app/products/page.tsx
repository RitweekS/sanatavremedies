"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "../data/products";
import {
  Search,
  CheckCircle,
  FileText,
  ChevronRight,
  Heart,
  Undo2
} from "lucide-react";
import content from "../data/content.json";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get all unique categories
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];

  // Filter products based on search query and category
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-slate-50/50 min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="max-w-3xl mb-12 space-y-3">
          <h1 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            {content.productsPage.tag}
          </h1>
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            {content.productsPage.title}
          </h2>
          <p className="text-base text-slate-650 leading-relaxed">
            {content.productsPage.description}
          </p>
        </div>

        {/* Filter and Search Panel */}
        <div className="bg-white rounded-2xl border border-slate-150 shadow-sm p-6 mb-10 space-y-6">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:max-w-md">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by medicine name, chemical name..."
                className="block w-full pl-11 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-sm transition-all"
              />
            </div>
          </div>

          {/* Category Pills */}
          <div className="border-t border-slate-100 pt-5">
            <div className="flex flex-wrap gap-2.5">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${selectedCategory === category
                      ? "bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/10"
                      : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-650 hover:text-slate-900"
                    }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-slate-350 transition-all duration-300"
              >
                <div>
                  {/* Stylized Medicine Box Header */}
                  <div className={`h-44 bg-gradient-to-tr ${product.colorTheme.primary} p-6 flex flex-col justify-between text-white relative overflow-hidden`}>
                    <div className="absolute right-0 bottom-0 w-28 h-28 bg-white/10 rounded-full blur-xl translate-x-4 translate-y-4" />

                    <div className="flex justify-between items-start z-10">
                      <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-sm border border-white/10">
                        {product.category}
                      </span>
                      <Heart className="w-5 h-5 text-white/80 hover:text-white cursor-pointer transition-colors" />
                    </div>

                    <div className="z-10">
                      <h3 className="text-2xl font-bold tracking-tight">{product.name}</h3>
                      <p className="text-xs text-white/80 font-medium truncate mt-0.5">{product.genericName}</p>
                    </div>
                  </div>

                  {/* Card Info Body */}
                  <div className="p-6 space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {product.shortDescription}
                    </p>

                    {/* Quick Specs */}
                    <div className="space-y-2 pt-2 border-t border-slate-50">
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Route: {product.specifications.routeOfAdministration}</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                        <FileText className="w-4 h-4 text-blue-500 shrink-0" />
                        <span>Status: {product.specifications.regulatoryStatus}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Button */}
                <div className="p-6 pt-0">
                  <Link
                    href={`/products/${product.id}`}
                    className="w-full inline-flex items-center justify-center px-4 py-3 rounded-xl bg-slate-50 hover:bg-blue-50 hover:text-blue-700 text-slate-700 text-sm font-medium border border-slate-200 hover:border-blue-150 transition-all duration-200 gap-1.5"
                  >
                    View Full Details
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-white border border-slate-150 rounded-2xl p-12 text-center max-w-md mx-auto space-y-5">
            <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-bold text-slate-900 text-lg">No formulations found</h4>
              <p className="text-sm text-slate-500">
                We couldn&apos;t find any products matching your current query or category. Try clearing filters or revising text.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <Undo2 className="w-4 h-4" />
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
