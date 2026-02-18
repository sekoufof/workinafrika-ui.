"use client";

import Image from "next/image";
import { useRef } from "react";

function IconChevronLeft(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function IconChevronRight(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

const jobs = [
  { company: "NW TV", title: "Développeur Front-End", city: "Dakar", type: "CDI", logo: "/assets/logos/nw.png" },
  { company: "OMNES", title: "Responsable Commercial", city: "Bamako", type: "CDI", logo: "/assets/logos/omnes.png" },
  { company: "Sahel Capital", title: "Comptable Confirmé", city: "Abidjan", type: "CDI", logo: "/assets/logos/sahel.png" },
  { company: "Cimef", title: "Consultant Cybersécurité", city: "Dakar", type: "CDI", logo: "/assets/logos/cimef.png" },
  { company: "NW TV", title: "Data Analyst", city: "Lomé", type: "CDD", logo: "/assets/logos/nw.png" },
  { company: "OMNES", title: "Chef de Projet", city: "Cotonou", type: "CDI", logo: "/assets/logos/omnes.png" },
  { company: "Sahel Capital", title: "Auditeur Interne", city: "Ouagadougou", type: "CDI", logo: "/assets/logos/sahel.png" },
  { company: "Cimef", title: "Ingénieur DevOps", city: "Dakar", type: "CDI", logo: "/assets/logos/cimef.png" },
];

export default function PopularJobs() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const step = 320;
    el.scrollBy({ left: dir === "left" ? -step : step, behavior: "smooth" });
  };

  return (
    <section className="relative py-14">
      {/* fond + texture */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,91,255,.08),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(15,23,42,.05),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "url(/assets/background/pattern-afrique.png)",
            backgroundSize: "900px",
            backgroundPosition: "center",
          }}
        />
      </div>

      <div className="container-wa">
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
          Offres populaires
        </h2>

        <div className="mt-10 -mx-4 sm:mx-0 relative">
          {/* Left scroll indicator */}
          <button
            type="button"
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md ring-1 ring-slate-200/80 hover:bg-white hover:text-slate-900 sm:left-2"
            aria-label="Défiler vers la gauche"
          >
            <IconChevronLeft className="h-6 w-6" />
          </button>
          {/* Right scroll indicator */}
          <button
            type="button"
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-md ring-1 ring-slate-200/80 hover:bg-white hover:text-slate-900 sm:right-2"
            aria-label="Défiler vers la droite"
          >
            <IconChevronRight className="h-6 w-6" />
          </button>

          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto overflow-y-hidden pb-2 pl-14 pr-14 sm:pl-14 sm:pr-14 scroll-smooth"
            style={{ scrollbarWidth: "thin" }}
          >
            {jobs.map((j, i) => (
              <div
                key={`${j.title}-${i}`}
                className="min-w-[280px] sm:min-w-[300px] flex-shrink-0 rounded-3xl border border-blue-100 bg-white/70 p-6 card-shadow backdrop-blur"
              >
                <div className="flex items-center gap-2">
                  <div className="relative h-8 w-20">
                    <Image src={j.logo} alt={j.company} fill className="object-contain" />
                  </div>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-slate-900">{j.title}</h3>

                <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
                  <span>📍</span>
                  <span>{j.city}</span>
                </div>

                <div className="mt-5 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-slate-900">
                  {j.type}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
