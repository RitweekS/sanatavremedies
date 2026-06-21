import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../data/products";
import {
  ArrowLeft,
  Activity,
  CheckCircle,
  FileText,
  AlertTriangle,
  Layers,
  Thermometer,
  ShieldCheck,
  Package,
  BookOpen
} from "lucide-react";

interface ProductDetailsProps {
  params: Promise<{ id: string }>;
}

// Generate static parameters for build-time generation
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({ params }: ProductDetailsProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-650 hover:text-blue-600 transition-colors group"
          >
            <ArrowLeft className="w-4.5 h-4.5 group-hover:-translate-x-1 transition-transform" />
            Back to Therapeutics
          </Link>
        </div>

        {/* Main Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Visual Representation & Technical Specs (5/12 width) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Box Graphic Representation */}
            <div className={`rounded-3xl bg-gradient-to-tr ${product.colorTheme.primary} p-8 text-white relative overflow-hidden shadow-md border border-white/10 aspect-[4/3] flex flex-col justify-between`}>
              <div className="absolute right-0 bottom-0 w-48 h-48 bg-white/10 rounded-full blur-2xl translate-x-12 translate-y-12" />
              
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <Activity className="w-6 h-6 text-white/90" />
                  <span className="text-xs font-bold uppercase tracking-wider">Sanatav Quality</span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-black/20 backdrop-blur-sm border border-white/10">
                  {product.category}
                </span>
              </div>

              <div>
                <h1 className="text-4xl font-extrabold tracking-tight">{product.name}</h1>
                <p className="text-sm text-white/80 font-medium tracking-wide mt-1 italic">{product.genericName}</p>
              </div>

              <div className="flex justify-between items-end pt-4 border-t border-white/20">
                <div className="text-left">
                  <span className="block text-[10px] text-white/60 uppercase tracking-widest font-semibold">Standard Pack</span>
                  <span className="text-xs font-bold tracking-tight">{product.packaging.split('.')[0]}</span>
                </div>
                <div className="text-right">
                  <span className="block text-[10px] text-white/60 uppercase tracking-widest font-semibold">Facility Status</span>
                  <span className="text-xs font-bold tracking-tight">WHO-GMP Approved</span>
                </div>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="bg-white rounded-2xl border border-slate-150 shadow-sm p-6 space-y-5">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
                <FileText className="w-4.5 h-4.5 text-blue-600" />
                Technical Specifications
              </h3>
              
              <div className="divide-y divide-slate-100 text-xs">
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-semibold text-slate-500 shrink-0">Chemical Class</span>
                  <span className="text-slate-800 text-right">{product.specifications.chemicalClass}</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-semibold text-slate-500 shrink-0">Route</span>
                  <span className="text-slate-800 text-right">{product.specifications.routeOfAdministration}</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-semibold text-slate-500 shrink-0">Storage</span>
                  <span className="text-slate-800 text-right">{product.specifications.storage}</span>
                </div>
                <div className="py-3 flex justify-between gap-4">
                  <span className="font-semibold text-slate-500 shrink-0">Regulatory Class</span>
                  <span className="text-slate-800 text-right font-bold text-blue-650">{product.specifications.regulatoryStatus}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Descriptions, Ingredients, Dosage & Safety (7/12 width) */}
          <div className="lg:col-span-7 space-y-8 bg-white rounded-3xl border border-slate-150 p-8 shadow-sm">
            
            {/* Title Block */}
            <div className="space-y-2 border-b border-slate-100 pb-6">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded">
                {product.category}
              </span>
              <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight pt-1">
                {product.name}
              </h2>
              <p className="text-sm font-semibold text-slate-500">
                Active Ingredient: <span className="text-slate-700 italic">{product.genericName}</span>
              </p>
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-600" />
                Product Overview
              </h3>
              <p className="text-sm text-slate-650 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Ingredients */}
            <div className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-600" />
                Composition & Ingredients
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-50/50 p-5 rounded-2xl border border-slate-100">
                {product.ingredients.map((ing, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs font-semibold text-slate-700">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{ing}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Dosage & Packaging */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Thermometer className="w-5 h-5 text-blue-600" />
                  Administration & Dosage
                </h3>
                <p className="text-xs text-slate-650 leading-relaxed">
                  {product.dosage}
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Package className="w-5 h-5 text-blue-600" />
                  Packaging Specifications
                </h3>
                <p className="text-xs text-slate-650 leading-relaxed">
                  {product.packaging}
                </p>
              </div>
            </div>

            {/* Safety Information (Amber Callout Banner) */}
            <div className="bg-amber-50/60 border border-amber-250 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="text-sm font-bold text-amber-850 uppercase tracking-wider flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                Critical Safety Information
              </h3>
              <ul className="list-disc pl-5 text-xs text-amber-900/90 space-y-2 font-medium">
                {product.safetyInfo.map((info, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {info}
                  </li>
                ))}
              </ul>
              <div className="pt-2 flex items-center gap-1.5 text-[10px] text-amber-700/80 font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" />
                Consult a physician prior to prescribing or administering this agent.
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
