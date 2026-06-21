import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ShieldCheck, Award } from "lucide-react";
import content from "../data/content.json";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const {
    logo,
    tagline,
    badges,
    qualityBanners,
    quickLinks,
    contactInfo,
    copyright,
    bottomLinks
  } = content.footer;

  return (
    <footer className="bg-slate-900 text-slate-350 border-t border-slate-800">
      {/* Top Banner - Security & Support */}
      <div className="border-b border-slate-800/80 bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            {qualityBanners.map((banner, index) => {
              const Icon = index === 0 ? ShieldCheck : index === 1 ? Award : Clock;
              return (
                <div key={index} className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-100">{banner.title}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">{banner.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand block (5/12 width) */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="flex items-center">
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-20 w-auto object-contain object-left max-w-[280px]"
              />
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {tagline}
            </p>
            <div className="flex items-center gap-2 pt-2">
              {badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="text-xs font-medium px-2.5 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700/60"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links (3/12 width) */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider">
              {quickLinks.title}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.links.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="hover:text-blue-400 transition-colors text-slate-400">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (4/12 width) */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-sm font-semibold text-slate-100 uppercase tracking-wider">
              {contactInfo.title}
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 leading-relaxed">
                  {contactInfo.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                <span className="text-slate-400">{contactInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4.5 h-4.5 text-blue-400 shrink-0" />
                <span className="text-slate-400">{contactInfo.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright segment */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} {copyright}</p>
          <div className="flex gap-6">
            {bottomLinks.map((link, idx) => (
              <a key={idx} href={link.href} className="hover:text-slate-350 transition-colors">
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
