/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, RefreshCw, CheckCircle, AlertCircle, Settings, Home, Activity, Info, PhoneCall } from "lucide-react";
import initialContent from "../data/content.json";

export default function EditContentPage() {
  const [contentData, setContentData] = useState(initialContent);
  const [activeTab, setActiveTab] = useState("general");
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  // Expandable state for products list to keep UI tidy
  const [expandedProductIdx, setExpandedProductIdx] = useState<number | null>(null);

  const tabs = [
    { id: "general", label: "General & Meta", icon: Settings },
    { id: "home", label: "Home Page", icon: Home },
    { id: "products", label: "Products Catalog", icon: Activity },
    { id: "about", label: "About Page", icon: Info },
    { id: "contact", label: "Contact Page", icon: PhoneCall }
  ];

  // Helper to deep update simple paths
  const updateField = (path: string[], value: any) => {
    setContentData((prev: any) => {
      const updated = JSON.parse(JSON.stringify(prev));
      let current = updated;
      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]];
      }
      current[path[path.length - 1]] = value;
      return updated;
    });
  };

  // Helper to update array item fields
  const updateArrayField = (arrayPath: string[], index: number, key: string, value: any) => {
    setContentData((prev: any) => {
      const updated = JSON.parse(JSON.stringify(prev));
      let current = updated;
      for (let i = 0; i < arrayPath.length; i++) {
        current = current[arrayPath[i]];
      }
      current[index] = {
        ...current[index],
        [key]: value
      };
      return updated;
    });
  };

  // Helper to update arrays of strings
  const updateStringArrayItem = (arrayPath: string[], index: number, value: string) => {
    setContentData((prev: any) => {
      const updated = JSON.parse(JSON.stringify(prev));
      let current = updated;
      for (let i = 0; i < arrayPath.length; i++) {
        current = current[arrayPath[i]];
      }
      current[index] = value;
      return updated;
    });
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus("idle");
    setStatusMessage("");

    try {
      const response = await fetch("/api/save-content", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contentData)
      });

      if (!response.ok) {
        throw new Error("Failed to write updates to content.json file.");
      }

      setSaveStatus("success");
      setStatusMessage("Content database updated successfully! Your website is live with the new text.");
      
      // Auto dismiss success toast
      setTimeout(() => {
        setSaveStatus("idle");
        setStatusMessage("");
      }, 5000);
    } catch (err: any) {
      setSaveStatus("error");
      setStatusMessage(err.message || "An unexpected error occurred while saving.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (confirm("Are you sure you want to discard your unsaved changes and reload original content?")) {
      setContentData(initialContent);
    }
  };

  const handleAddProduct = () => {
    const newProduct = {
      id: "new-formulation-" + Date.now(),
      name: "New Therapeutics Formula",
      genericName: "Generic Ingredient (00mg)",
      category: "Cardiovascular",
      shortDescription: "A highly effective therapeutic agent designed to support clinical outcomes.",
      description: "Manufactured under strict WHO-GMP compliance, this formulation delivers high bioavailability and consistent therapeutic efficacy for patients globally.",
      ingredients: [
        "Active Ingredient (50mg) - Active API",
        "Microcrystalline Cellulose NF",
        "Magnesium Stearate NF"
      ],
      dosage: "For oral administration. Take once daily or as directed by a healthcare professional.",
      packaging: "Alu-Alu blister pack of 10 tablets. Carton contains 3 blisters (30 tablets total).",
      safetyInfo: [
        "Do not use if you have active liver disease.",
        "Report any muscle pain or unexplained weakness to your physician.",
        "Keep out of reach of children."
      ],
      specifications: {
        chemicalClass: "Synthetic chemical compound",
        routeOfAdministration: "Oral",
        storage: "Store at 20°C to 25°C. Protect from moisture.",
        regulatoryStatus: "Prescription Only Medicine (POM)"
      },
      colorTheme: {
        primary: "from-blue-600 to-sky-500",
        secondary: "bg-blue-50 text-blue-700 border-blue-150",
        bg: "bg-blue-50/30",
        text: "text-blue-900"
      }
    };

    setContentData((prev: any) => {
      const updated = JSON.parse(JSON.stringify(prev));
      updated.products.push(newProduct);
      return updated;
    });

    setExpandedProductIdx(contentData.products.length);
  };

  const handleRemoveProduct = (index: number) => {
    const product = contentData.products[index];
    if (confirm(`Are you sure you want to remove the formulation "${product.name || product.id}"? This cannot be undone until you save changes.`)) {
      setContentData((prev: any) => {
        const updated = JSON.parse(JSON.stringify(prev));
        updated.products.splice(index, 1);
        return updated;
      });
      setExpandedProductIdx(null);
    }
  };

  return (
    <div className="bg-slate-50/50 min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-200 pb-6">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-550 hover:text-blue-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Return to Website
            </Link>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Website Content Management Dashboard
            </h1>
            <p className="text-xs text-slate-500">
              Temporary Live Editor Panel — Changes write directly to <code className="bg-slate-100 px-1 py-0.5 rounded text-blue-650">app/data/content.json</code>.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleReset}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-250 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className="w-4 h-4" />
              Discard Changes
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-md hover:shadow transition-all cursor-pointer disabled:opacity-50"
            >
              {isSaving ? (
                <>
                  <div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  Writing to JSON...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Content
                </>
              )}
            </button>
          </div>
        </div>

        {/* Success/Error Alerts */}
        {statusMessage && (
          <div className={`p-4 rounded-xl border flex items-start gap-3 animate-fade-in ${
            saveStatus === "success" 
              ? "bg-emerald-50 border-emerald-250 text-emerald-800" 
              : "bg-rose-50 border-rose-250 text-rose-800"
          }`}>
            {saveStatus === "success" ? (
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div>
              <h4 className="font-bold text-sm">
                {saveStatus === "success" ? "Changes Applied Successfully" : "Error Occurred"}
              </h4>
              <p className="text-xs opacity-90 mt-0.5">{statusMessage}</p>
            </div>
          </div>
        )}

        {/* Tabbed Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Tabs Sidebar - Mobile Dropdown */}
          <div className="block lg:hidden w-full bg-white p-4 rounded-2xl border border-slate-150 shadow-sm">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Select Section to Edit
            </label>
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="block w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs shadow-sm"
            >
              {tabs.map((tab) => (
                <option key={tab.id} value={tab.id}>
                  {tab.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tabs Sidebar - Desktop Column */}
          <div className="hidden lg:flex lg:col-span-3 bg-white p-4 rounded-2xl border border-slate-150 shadow-sm flex-col gap-1.5">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-4 py-3 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                    activeTab === tab.id
                      ? "bg-blue-50 text-blue-700 shadow-sm"
                      : "text-slate-655 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <TabIcon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Form Workspace Area */}
          <div className="lg:col-span-9 bg-white p-6 sm:p-8 rounded-3xl border border-slate-150 shadow-sm space-y-8">
            
            {/* GENERAL TAB */}
            {activeTab === "general" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Metadata & Branding
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Control how search engines indexing the site view titles and branding copy.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-5 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Meta Page Title
                    </label>
                    <input
                      type="text"
                      value={contentData.metadata.title}
                      onChange={(e) => updateField(["metadata", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Meta Page Description
                    </label>
                    <textarea
                      rows={3}
                      value={contentData.metadata.description}
                      onChange={(e) => updateField(["metadata", "description"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Header Navigation & CTA
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Header CTA Text
                    </label>
                    <input
                      type="text"
                      value={contentData.navbar.cta.text}
                      onChange={(e) => updateField(["navbar", "cta", "text"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Header CTA Route Link
                    </label>
                    <input
                      type="text"
                      value={contentData.navbar.cta.href}
                      onChange={(e) => updateField(["navbar", "cta", "href"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Menu Link Routes
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {contentData.navbar.links.map((link, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-slate-150 bg-slate-50/30 space-y-3">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Link Name</label>
                          <input
                            type="text"
                            value={link.name}
                            onChange={(e) => updateArrayField(["navbar", "links"], idx, "name", e.target.value)}
                            className="block w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Path</label>
                          <input
                            type="text"
                            value={link.href}
                            onChange={(e) => updateArrayField(["navbar", "links"], idx, "href", e.target.value)}
                            className="block w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* HOME PAGE TAB */}
            {activeTab === "home" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Hero Slider Carousel
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Update the tags, headings, descriptions, and static image paths.
                  </p>
                </div>
                
                <div className="space-y-6 divide-y divide-slate-100">
                  {contentData.home.heroSlides.map((slide, idx) => (
                    <div key={idx} className={`space-y-4 text-sm ${idx > 0 ? "pt-6" : ""}`}>
                      <h4 className="font-bold text-xs text-blue-650 uppercase tracking-widest">
                        Hero Slide #{idx + 1}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tag</label>
                          <input
                            type="text"
                            value={slide.tag}
                            onChange={(e) => updateArrayField(["home", "heroSlides"], idx, "tag", e.target.value)}
                            className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Title</label>
                          <input
                            type="text"
                            value={slide.title}
                            onChange={(e) => updateArrayField(["home", "heroSlides"], idx, "title", e.target.value)}
                            className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Description</label>
                          <textarea
                            rows={2}
                            value={slide.desc}
                            onChange={(e) => updateArrayField(["home", "heroSlides"], idx, "desc", e.target.value)}
                            className="block w-full px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Image Asset Path (e.g. /images/logo.png)</label>
                          <input
                            type="text"
                            value={slide.img}
                            onChange={(e) => updateArrayField(["home", "heroSlides"], idx, "img", e.target.value)}
                            className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Welcome Panel & Stats
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Welcome Section Tag</label>
                    <input
                      type="text"
                      value={contentData.home.welcome.tag}
                      onChange={(e) => updateField(["home", "welcome", "tag"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Welcome Section Title</label>
                    <input
                      type="text"
                      value={contentData.home.welcome.title}
                      onChange={(e) => updateField(["home", "welcome", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Welcome Panel Description</label>
                  <textarea
                    rows={3}
                    value={contentData.home.welcome.desc}
                    onChange={(e) => updateField(["home", "welcome", "desc"], e.target.value)}
                    className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none"
                  />
                </div>

                {/* Dashboard Stats */}
                <div className="space-y-4 pt-2 text-sm">
                  <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Welcome Banner Statistics</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {contentData.home.welcome.stats.map((stat, idx) => (
                      <div key={idx} className="p-4 rounded-xl border border-slate-150 bg-slate-50/20 space-y-3">
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Stat Value (e.g. 99.8%)</label>
                          <input
                            type="text"
                            value={stat.value}
                            onChange={(e) => updateArrayField(["home", "welcome", "stats"], idx, "value", e.target.value)}
                            className="block w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-bold"
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase">Stat Label</label>
                          <input
                            type="text"
                            value={stat.label}
                            onChange={(e) => updateArrayField(["home", "welcome", "stats"], idx, "label", e.target.value)}
                            className="block w-full px-3 py-1.5 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Product Carousel Headers
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tag</label>
                    <input
                      type="text"
                      value={contentData.home.productsCarousel.tag}
                      onChange={(e) => updateField(["home", "productsCarousel", "tag"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      value={contentData.home.productsCarousel.title}
                      onChange={(e) => updateField(["home", "productsCarousel", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* PRODUCTS TAB */}
            {activeTab === "products" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Products Catalog Header
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Settings for the catalog listing page.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">Tag</label>
                    <input
                      type="text"
                      value={contentData.productsPage.tag}
                      onChange={(e) => updateField(["productsPage", "tag"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      value={contentData.productsPage.title}
                      onChange={(e) => updateField(["productsPage", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  <label className="block text-[10px] font-bold text-slate-700 uppercase tracking-wider">Catalog Description</label>
                  <textarea
                    rows={2}
                    value={contentData.productsPage.description}
                    onChange={(e) => updateField(["productsPage", "description"], e.target.value)}
                    className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none text-xs"
                  />
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center justify-between">
                    <span>Products Directory List ({contentData.products.length})</span>
                    <button
                      type="button"
                      onClick={handleAddProduct}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer hover:translate-y-[-1px] select-none"
                    >
                      + Add New Product
                    </button>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Click a product to expand and edit ingredients, specifications, packaging, and safety statements.
                  </p>
                </div>

                {/* Expandable products catalog items */}
                <div className="space-y-3">
                  {contentData.products.map((product, pIdx) => {
                    const isExpanded = expandedProductIdx === pIdx;
                    return (
                      <div key={product.id} className="border border-slate-200 rounded-xl overflow-hidden shadow-sm bg-white">
                        <button
                          type="button"
                          onClick={() => setExpandedProductIdx(isExpanded ? null : pIdx)}
                          className="w-full text-left px-5 py-4 bg-slate-50 hover:bg-slate-100/70 border-b border-slate-100 transition-colors flex justify-between items-center text-sm font-bold text-slate-800"
                        >
                          <div className="space-y-0.5">
                            <span>{product.name}</span>
                            <span className="block text-[10px] text-slate-500 font-semibold italic">{product.genericName}</span>
                          </div>
                          <span className="text-xs text-blue-600 font-semibold uppercase">{isExpanded ? "Collapse" : "Expand"}</span>
                        </button>

                        {isExpanded && (
                          <div className="p-6 space-y-6 text-sm divide-y divide-slate-100">
                            
                            {/* Basic Product Info Section */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5">
                              <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Product Name</label>
                                <input
                                  type="text"
                                  value={product.name}
                                  onChange={(e) => updateArrayField(["products"], pIdx, "name", e.target.value)}
                                  className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-bold"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Product ID Slug (URL slug, lowercase & hyphenated)</label>
                                <input
                                  type="text"
                                  value={product.id}
                                  onChange={(e) => {
                                    const cleanSlug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "");
                                    updateArrayField(["products"], pIdx, "id", cleanSlug);
                                  }}
                                  className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-semibold"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Generic / Active Chemical Name</label>
                                <input
                                  type="text"
                                  value={product.genericName}
                                  onChange={(e) => updateArrayField(["products"], pIdx, "genericName", e.target.value)}
                                  className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Category Tag</label>
                                <input
                                  type="text"
                                  value={product.category}
                                  onChange={(e) => updateArrayField(["products"], pIdx, "category", e.target.value)}
                                  className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                />
                              </div>
                              <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Short Description (Cards)</label>
                                <textarea
                                  rows={2}
                                  value={product.shortDescription}
                                  onChange={(e) => updateArrayField(["products"], pIdx, "shortDescription", e.target.value)}
                                  className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                                />
                              </div>
                            </div>

                            {/* Full Description & Dosage */}
                            <div className="grid grid-cols-1 gap-4 py-5">
                              <div className="space-y-1">
                                <label className="block text-[10px] font-bold text-slate-500 uppercase">Full Description (Product Details Page)</label>
                                <textarea
                                  rows={4}
                                  value={product.description}
                                  onChange={(e) => updateArrayField(["products"], pIdx, "description", e.target.value)}
                                  className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                                />
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Dosage Instructions</label>
                                  <textarea
                                    rows={3}
                                    value={product.dosage}
                                    onChange={(e) => updateArrayField(["products"], pIdx, "dosage", e.target.value)}
                                    className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Packaging Info</label>
                                  <textarea
                                    rows={3}
                                    value={product.packaging}
                                    onChange={(e) => updateArrayField(["products"], pIdx, "packaging", e.target.value)}
                                    className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Specifications Sub-fields */}
                            <div className="py-5 space-y-4">
                              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-700">Technical Specifications</h5>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Chemical Class</label>
                                  <input
                                    type="text"
                                    value={product.specifications.chemicalClass}
                                    onChange={(e) => {
                                      const updatedSpecs = { ...product.specifications, chemicalClass: e.target.value };
                                      updateArrayField(["products"], pIdx, "specifications", updatedSpecs);
                                    }}
                                    className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Route of Administration</label>
                                  <input
                                    type="text"
                                    value={product.specifications.routeOfAdministration}
                                    onChange={(e) => {
                                      const updatedSpecs = { ...product.specifications, routeOfAdministration: e.target.value };
                                      updateArrayField(["products"], pIdx, "specifications", updatedSpecs);
                                    }}
                                    className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Storage Instructions</label>
                                  <input
                                    type="text"
                                    value={product.specifications.storage}
                                    onChange={(e) => {
                                      const updatedSpecs = { ...product.specifications, storage: e.target.value };
                                      updateArrayField(["products"], pIdx, "specifications", updatedSpecs);
                                    }}
                                    className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                  />
                                </div>
                                <div className="space-y-1">
                                  <label className="block text-[10px] font-bold text-slate-500 uppercase">Regulatory Class Status</label>
                                  <input
                                    type="text"
                                    value={product.specifications.regulatoryStatus}
                                    onChange={(e) => {
                                      const updatedSpecs = { ...product.specifications, regulatoryStatus: e.target.value };
                                      updateArrayField(["products"], pIdx, "specifications", updatedSpecs);
                                    }}
                                    className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                  />
                                </div>
                              </div>
                            </div>

                            {/* Active Composition/Ingredients */}
                            <div className="py-5 space-y-3">
                              <h5 className="font-bold text-xs uppercase tracking-wider text-slate-700">Composition & Ingredients</h5>
                              <div className="grid grid-cols-1 gap-2.5">
                                {product.ingredients.map((ing, ingIdx) => (
                                  <div key={ingIdx} className="flex gap-2 items-center">
                                    <input
                                      type="text"
                                      value={ing}
                                      onChange={(e) => {
                                        const updatedIngs = [...product.ingredients];
                                        updatedIngs[ingIdx] = e.target.value;
                                        updateArrayField(["products"], pIdx, "ingredients", updatedIngs);
                                      }}
                                      className="block w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                                    />
                                  </div>
                                ))}
                              </div>
                            </div>

                             {/* Safety Statements */}
                             <div className="py-5 space-y-3">
                               <h5 className="font-bold text-xs uppercase tracking-wider text-slate-700">Safety & Side Effect Warnings</h5>
                               <div className="grid grid-cols-1 gap-3">
                                 {product.safetyInfo.map((safety, safeIdx) => (
                                   <div key={safeIdx} className="flex gap-2 items-start">
                                     <textarea
                                       rows={2}
                                       value={safety}
                                       onChange={(e) => {
                                         const updatedSafety = [...product.safetyInfo];
                                         updatedSafety[safeIdx] = e.target.value;
                                         updateArrayField(["products"], pIdx, "safetyInfo", updatedSafety);
                                       }}
                                       className="block w-full px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                                     />
                                   </div>
                                 ))}
                               </div>
                             </div>

                             {/* Danger Zone: Remove Formulation */}
                             <div className="py-5 pt-6 border-t border-slate-100 flex justify-between items-center bg-rose-50/20 -mx-6 px-6 -mb-6 rounded-b-2xl">
                               <div className="space-y-0.5">
                                 <span className="block text-xs font-bold text-rose-900">Remove Formulation</span>
                                 <span className="block text-[10px] text-rose-700">Remove this product listing from the website catalog.</span>
                               </div>
                               <button
                                 type="button"
                                 onClick={() => handleRemoveProduct(pIdx)}
                                 className="px-4 py-2 rounded-xl bg-rose-100/60 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold shadow-sm transition-all cursor-pointer"
                               >
                                 Delete Product
                               </button>
                             </div>

                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ABOUT PAGE TAB */}
            {activeTab === "about" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    About Page Overview
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tag</label>
                    <input
                      type="text"
                      value={contentData.about.header.tag}
                      onChange={(e) => updateField(["about", "header", "tag"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      value={contentData.about.header.title}
                      onChange={(e) => updateField(["about", "header", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Paragraph 1</label>
                    <textarea
                      rows={3}
                      value={contentData.about.header.desc1}
                      onChange={(e) => updateField(["about", "header", "desc1"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none text-xs"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Paragraph 2</label>
                    <textarea
                      rows={3}
                      value={contentData.about.header.desc2}
                      onChange={(e) => updateField(["about", "header", "desc2"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none text-xs"
                    />
                  </div>
                </div>

                {/* About Stats list */}
                <div className="space-y-3 pt-2 text-sm">
                  <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Header Highlights Stats</span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {contentData.about.header.stats.map((stat, idx) => (
                      <div key={idx} className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Bullet #{idx + 1}</label>
                        <input
                          type="text"
                          value={stat}
                          onChange={(e) => updateStringArrayItem(["about", "header", "stats"], idx, e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-semibold"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Corporate Milestones
                  </h3>
                </div>
                <div className="space-y-4">
                  {contentData.about.milestones.list.map((m, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-150 bg-slate-50/20 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Year</label>
                        <input
                          type="text"
                          value={m.year}
                          onChange={(e) => updateArrayField(["about", "milestones", "list"], idx, "year", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Milestone Title</label>
                        <input
                          type="text"
                          value={m.title}
                          onChange={(e) => updateArrayField(["about", "milestones", "list"], idx, "title", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-semibold"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-3">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Description</label>
                        <input
                          type="text"
                          value={m.desc}
                          onChange={(e) => updateArrayField(["about", "milestones", "list"], idx, "desc", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Corporate Pillars */}
                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Corporate Pillars
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {contentData.about.pillars.map((pillar, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-slate-150 bg-slate-50/20 space-y-3 text-sm">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Pillar Title</label>
                        <input
                          type="text"
                          value={pillar.title}
                          onChange={(e) => updateArrayField(["about", "pillars"], idx, "title", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Description</label>
                        <textarea
                          rows={3}
                          value={pillar.desc}
                          onChange={(e) => updateArrayField(["about", "pillars"], idx, "desc", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Advisory Board Panel
                  </h3>
                </div>
                <div className="space-y-4">
                  {contentData.about.team.list.map((member, idx) => (
                    <div key={idx} className="p-5 border border-slate-150 rounded-xl bg-slate-50/25 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Member Name</label>
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => updateArrayField(["about", "team", "list"], idx, "name", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Advisory Role</label>
                        <input
                          type="text"
                          value={member.role}
                          onChange={(e) => updateArrayField(["about", "team", "list"], idx, "role", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-semibold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Credentials / Degree</label>
                        <input
                          type="text"
                          value={member.deg}
                          onChange={(e) => updateArrayField(["about", "team", "list"], idx, "deg", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-medium italic"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Initials Logo (2 Letters)</label>
                        <input
                          type="text"
                          value={member.initials}
                          onChange={(e) => updateArrayField(["about", "team", "list"], idx, "initials", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                        />
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Advisory Biography</label>
                        <textarea
                          rows={2}
                          value={member.desc}
                          onChange={(e) => updateArrayField(["about", "team", "list"], idx, "desc", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs resize-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CONTACT PAGE TAB */}
            {activeTab === "contact" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Contact Page Header
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Tag</label>
                    <input
                      type="text"
                      value={contentData.contact.header.tag}
                      onChange={(e) => updateField(["contact", "header", "tag"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Title</label>
                    <input
                      type="text"
                      value={contentData.contact.header.title}
                      onChange={(e) => updateField(["contact", "header", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>
                <div className="space-y-1.5 text-sm">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Header Description</label>
                  <textarea
                    rows={2}
                    value={contentData.contact.header.desc}
                    onChange={(e) => updateField(["contact", "header", "desc"], e.target.value)}
                    className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none text-xs"
                  />
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Corporate Divisions
                  </h3>
                </div>
                <div className="space-y-3 pt-2 text-sm">
                  <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Form Target Divisions</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {contentData.contact.form.divisions.map((div, idx) => (
                      <div key={idx} className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Division Option #{idx + 1}</label>
                        <input
                          type="text"
                          value={div}
                          onChange={(e) => updateStringArrayItem(["contact", "form", "divisions"], idx, e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-semibold"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Direct Coordinates Blocks
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {contentData.contact.coordinates.map((coord, idx) => (
                    <div key={idx} className="p-4 border border-slate-150 rounded-xl bg-slate-50/20 space-y-3 text-sm">
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Coordinate Title</label>
                        <input
                          type="text"
                          value={coord.title}
                          onChange={(e) => updateArrayField(["contact", "coordinates"], idx, "title", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[10px] font-bold text-slate-500 uppercase">Coordinate Value</label>
                        <input
                          type="text"
                          value={coord.value}
                          onChange={(e) => updateArrayField(["contact", "coordinates"], idx, "value", e.target.value)}
                          className="block w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 text-xs"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-6">
                  <h3 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                    Blueprint Site Map Metadata
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Map Title</label>
                    <input
                      type="text"
                      value={contentData.contact.map.title}
                      onChange={(e) => updateField(["contact", "map", "title"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Badge Tag</label>
                    <input
                      type="text"
                      value={contentData.contact.map.badge}
                      onChange={(e) => updateField(["contact", "map", "badge"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">Legend Label</label>
                    <input
                      type="text"
                      value={contentData.contact.map.legend}
                      onChange={(e) => updateField(["contact", "map", "legend"], e.target.value)}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
