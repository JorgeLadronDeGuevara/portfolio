import { BriefcaseBusiness, GraduationCap, MapPin, Rocket } from "lucide-react";
import { siteConfig } from "@/config/site";

const profileItems = [
  {
    icon: MapPin,
    value: "Chiriquí, Panama",
  },
  {
    icon: GraduationCap,
    value: "Software Development Graduate · 2025",
  },
  {
    icon: BriefcaseBusiness,
    value: "2 commercial projects delivered",
  },
  {
    icon: Rocket,
    value: "Open to remote opportunities",
  },
];

export default function DeveloperCard() {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
      <div className="rounded-[1.5rem] border border-white/10 bg-[#05070d]/70 p-8">
        <p className="text-xs font-bold uppercase tracking-[0.35em] text-blue-400">
          Developer Profile
        </p>

        <h3 className="mt-5 text-2xl font-black text-white">
          {siteConfig.name}
        </h3>

        <p className="mt-2 text-sm text-slate-400">{siteConfig.role}</p>

        <div className="mt-8 space-y-4">
          {profileItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.value} className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Icon size={20} />
                </div>

                <p className="text-sm font-semibold text-slate-200">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
          <p className="text-sm font-bold text-white">Current Focus</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Building modern, maintainable and user-centered software with
            Next.js, TypeScript, Electron and scalable architecture.
          </p>
        </div>
      </div>
    </div>
  );
}