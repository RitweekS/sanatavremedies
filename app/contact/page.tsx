"use client";

import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Building,
  Activity,
  AlertCircle
} from "lucide-react";
import content from "../data/content.json";

export default function ContactPage() {
  const { header, form, coordinates, map } = content.contact;

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    division: form.divisions[0] || "General Inquiry",
    message: "",
  });

  // UI States
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrorMessage(""); // clear errors
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic Validations
    if (!formData.name.trim()) {
      setErrorMessage("Please enter your name.");
      return;
    }
    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMessage("Please enter a valid corporate email address.");
      return;
    }
    if (!formData.message.trim() || formData.message.length < 15) {
      setErrorMessage("Please enter a message of at least 15 characters.");
      return;
    }

    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        org: "",
        division: form.divisions[0] || "General Inquiry",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="bg-slate-50/50 min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header Block */}
        <div className="max-w-3xl space-y-3">
          <h1 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            {header.tag}
          </h1>
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight">
            {header.title}
          </h2>
          <p className="text-base text-slate-650 leading-relaxed">
            {header.desc}
          </p>
        </div>

        {/* Contact Coordinates & Form Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Form Card (7/12 width) */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-150 p-8 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-4">
              {form.title}
            </h3>

            {submitSuccess ? (
              /* Success Card */
              <div className="bg-emerald-50 border border-emerald-250 rounded-2xl p-6 text-center space-y-4 animate-fade-in">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-emerald-950 text-lg">{form.successTitle}</h4>
                  <p className="text-sm text-emerald-800 leading-relaxed">
                    {form.successDesc}
                  </p>
                </div>
                <button
                  onClick={() => setSubmitSuccess(false)}
                  className="px-5 py-2 rounded-xl bg-white hover:bg-emerald-100/50 border border-emerald-200 text-emerald-900 text-xs font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  Submit Another Query
                </button>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} className="space-y-5 text-sm">
                
                {/* Error Banner */}
                {errorMessage && (
                  <div className="p-4 bg-rose-50 border border-rose-150 rounded-xl text-rose-800 flex items-center gap-2.5 font-medium animate-fade-in text-xs">
                    <AlertCircle className="w-4.5 h-4.5 text-rose-600 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Dr. Arthur Pendelton"
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. partners@healthsystems.com"
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="org" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Organization Name
                    </label>
                    <input
                      type="text"
                      id="org"
                      name="org"
                      value={formData.org}
                      onChange={handleInputChange}
                      placeholder="e.g. Metro Health Sourcing"
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="division" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Target Division
                    </label>
                    <select
                      id="division"
                      name="division"
                      value={formData.division}
                      onChange={handleInputChange}
                      className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900"
                    >
                      {form.divisions.map((div) => (
                        <option key={div} value={div}>
                          {div}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Inquiry Message *
                    </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Provide details about required volumes, regulatory documentation parameters, or CRO requirements..."
                    className="block w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm hover:shadow transition-colors duration-200 gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Validating Secure Channel...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Secure Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Coordinate Blocks & Map (5/12 width) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Coordinates Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coordinates.map((coord, idx) => {
                const Icon = coord.type === "phone" ? Phone
                  : coord.type === "email" ? Mail
                  : coord.title.toLowerCase().includes("hq") || coord.title.toLowerCase().includes("address") ? MapPin
                  : Clock;
                return (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-150 shadow-sm flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">{coord.title}</h4>
                      {coord.type === "email" ? (
                        <p className="text-sm font-semibold text-slate-900 mt-1 truncate max-w-[140px] sm:max-w-none">{coord.value}</p>
                      ) : coord.type === "phone" ? (
                        <p className="text-sm font-semibold text-slate-900 mt-1">{coord.value}</p>
                      ) : (
                        <p className="text-xs text-slate-655 mt-1">{coord.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom SVG Blueprint Map */}
            <div className="bg-white rounded-2xl border border-slate-150 shadow-sm p-6 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                  <Building className="w-4.5 h-4.5 text-blue-600" />
                  {map.title}
                </h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                  {map.badge}
                </span>
              </div>

              {/* Styled Lab Plan SVG Map representation */}
              <div className="relative w-full aspect-[4/3] bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center">
                {/* SVG Blueprint layout */}
                <svg className="w-full h-full p-6 text-slate-300" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Grid Lines */}
                  <line x1="0" y1="30" x2="200" y2="30" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="0" y1="60" x2="200" y2="60" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="0" y1="90" x2="200" y2="90" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="0" y1="120" x2="200" y2="120" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="40" y1="0" x2="40" y2="150" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="80" y1="0" x2="80" y2="150" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="120" y1="0" x2="120" y2="150" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="160" y1="0" x2="160" y2="150" stroke="#e2e8f0" strokeDasharray="3 3" />

                  {/* Buildings */}
                  {/* Block A: Administration */}
                  <rect x="20" y="20" width="70" height="40" rx="4" fill="#eff6ff" stroke="#bfdbfe" strokeWidth="1" />
                  <text x="55" y="44" fill="#1e3a8a" fontSize="6" fontWeight="bold" textAnchor="middle">ADMIN ANNEX</text>
                  
                  {/* Block B: Main Lab */}
                  <rect x="100" y="20" width="80" height="55" rx="4" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1" />
                  <text x="140" y="52" fill="#1e3a8a" fontSize="6" fontWeight="bold" textAnchor="middle">PRIMARY R&D LAB</text>
                  
                  {/* Block C: Logistics */}
                  <rect x="20" y="80" width="70" height="50" rx="4" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" />
                  <text x="55" y="108" fill="#475569" fontSize="6" fontWeight="bold" textAnchor="middle">COLD DISTRIBUTION</text>

                  {/* Roadways / Pathways */}
                  <rect x="92" y="0" width="6" height="150" fill="#f8fafc" />
                  <rect x="0" y="76" width="200" height="3" fill="#f8fafc" />

                  {/* HQ Red Location Dot */}
                  <circle cx="140" cy="40" r="4" fill="#ef4444" />
                  <circle cx="140" cy="40" r="8" stroke="#fca5a5" strokeWidth="1.5" className="animate-ping" />
                </svg>

                {/* Legend indicator */}
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm border border-slate-200 px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow-sm text-[9px] font-bold text-slate-800">
                  <Activity className="w-3.5 h-3.5 text-red-500 animate-pulse" />
                  {map.legend}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
