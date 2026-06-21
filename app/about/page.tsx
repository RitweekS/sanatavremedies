import {
  Compass,
  Eye,
  CheckCircle,
  FileCheck,
  Users,
  Award,
  ChevronRight
} from "lucide-react";
import content from "../data/content.json";

export default function AboutPage() {
  const { header, milestones, pillars, certifications, team } = content.about;

  return (
    <div className="bg-slate-50/50 min-h-screen py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* 1. Page Header / Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h1 className="text-xs font-bold text-blue-600 uppercase tracking-widest">
              {header.tag}
            </h1>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl tracking-tight leading-tight">
              {header.title}
            </h2>
            <p className="text-slate-650 text-sm sm:text-base leading-relaxed">
              {header.desc1}
            </p>
            <p className="text-slate-650 text-sm sm:text-base leading-relaxed">
              {header.desc2}
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              {header.stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs font-bold text-slate-800">
                  <CheckCircle className="w-4 h-4 text-blue-600" />
                  {stat}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-150 shadow-sm space-y-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-b border-slate-100 pb-3 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-600" />
              {milestones.title}
            </h3>
            <div className="space-y-4">
              {milestones.list.map((m, idx) => (
                <div key={idx} className="relative pl-6 border-l border-slate-200 space-y-1">
                  <div className="absolute top-1.5 left-[-4.5px] w-2 h-2 rounded-full bg-blue-600" />
                  <span className="block text-xs font-bold text-blue-600">{m.year} — {m.title}</span>
                  <p className="text-xs text-slate-500">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 2. Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((v, idx) => {
            const Icon = idx === 0 ? Compass : Eye;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-slate-150 shadow-sm space-y-4 hover:shadow-md transition-shadow duration-200"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${v.color} text-white flex items-center justify-center shadow-md shadow-blue-500/10`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">{v.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 3. Certifications Section */}
        <div className="bg-white rounded-3xl border border-slate-150 p-8 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center gap-1.5">
              <FileCheck className="w-4 h-4" />
              {certifications.tag}
            </h2>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              {certifications.title}
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              {certifications.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certifications.list.map((cert, index) => (
              <div
                key={index}
                className="p-5 rounded-2xl bg-slate-50/50 hover:bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm sm:text-base">{cert.name}</h4>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{cert.authority}</p>
                  </div>
                  <span className="shrink-0 text-[10px] font-bold px-2 py-1 rounded bg-blue-50 text-blue-700 border border-blue-100">
                    {cert.year}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Leadership / Advisory Team */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-xs font-bold text-blue-600 uppercase tracking-widest flex justify-center items-center gap-1.5">
              <Users className="w-4 h-4" />
              {team.tag}
            </h2>
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              {team.title}
            </h3>
            <p className="text-slate-500 text-sm">
              {team.desc}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.list.map((member, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-150 shadow-sm flex flex-col justify-between space-y-6 hover:shadow-md hover:border-slate-350 transition-all duration-300"
              >
                <div className="space-y-4">
                  {/* Styled Avatar */}
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center font-bold text-lg shadow-sm ${member.bg}`}>
                    {member.initials}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-900 text-base">{member.name}</h4>
                    <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{member.role}</p>
                    <p className="text-[10px] text-slate-455 font-medium leading-normal italic">{member.deg}</p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-100">
                    {member.desc}
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-1 text-[10px] font-bold text-blue-600 cursor-pointer hover:text-blue-700">
                  Read Credentials
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
