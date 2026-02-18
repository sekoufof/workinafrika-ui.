"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function IconPin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
      <path d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" />
    </svg>
  );
}

function IconCurrency(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6v12M15 9.5a3 3 0 1 0 0 5h3M9 14.5a3 3 0 0 1 0-5H6" strokeLinecap="round" />
    </svg>
  );
}

function IconCalendar(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function IconBriefcase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" strokeLinecap="round" />
      <path d="M5 8h14a2 2 0 0 1 2 2v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a2 2 0 0 1 2-2Z" />
      <path d="M3 13h18" strokeLinecap="round" />
    </svg>
  );
}

type Job = {
  company: string;
  title: string;
  city: string;
  country: string;
  type: string;
  category: string;
  logo: string;
  salaryMin: number;
  salaryMax: number;
  currency: string;
  postedDate: string;
};

const jobs: Job[] = [
  { company: "NW TV", title: "Développeur Front-End", city: "Dakar", country: "Sénégal", type: "CDI", category: "Tech", logo: "/assets/logos/nw.png", salaryMin: 800000, salaryMax: 1200000, currency: "CFA", postedDate: "18/02/2026" },
  { company: "OMNES", title: "Responsable Commercial", city: "Bamako", country: "Mali", type: "CDI", category: "Commerce", logo: "/assets/logos/omnes.png", salaryMin: 900000, salaryMax: 1400000, currency: "CFA", postedDate: "17/02/2026" },
  { company: "Sahel Capital", title: "Comptable Confirmé", city: "Abidjan", country: "Côte d'Ivoire", type: "CDI", category: "Finance", logo: "/assets/logos/sahel.png", salaryMin: 700000, salaryMax: 1000000, currency: "CFA", postedDate: "16/02/2026" },
  { company: "Cimef", title: "Consultant Cybersécurité", city: "Dakar", country: "Sénégal", type: "CDI", category: "Tech", logo: "/assets/logos/cimef.png", salaryMin: 1500000, salaryMax: 2200000, currency: "CFA", postedDate: "15/02/2026" },
  { company: "NW TV", title: "Data Analyst", city: "Lomé", country: "Togo", type: "CDD", category: "Tech", logo: "/assets/logos/nw.png", salaryMin: 600000, salaryMax: 900000, currency: "CFA", postedDate: "14/02/2026" },
  { company: "OMNES", title: "Chef de Projet", city: "Cotonou", country: "Bénin", type: "CDI", category: "Management", logo: "/assets/logos/omnes.png", salaryMin: 1100000, salaryMax: 1600000, currency: "CFA", postedDate: "13/02/2026" },
  { company: "Sahel Capital", title: "Auditeur Interne", city: "Ouagadougou", country: "Burkina Faso", type: "CDI", category: "Finance", logo: "/assets/logos/sahel.png", salaryMin: 950000, salaryMax: 1300000, currency: "CFA", postedDate: "12/02/2026" },
  { company: "Cimef", title: "Ingénieur DevOps", city: "Dakar", country: "Sénégal", type: "CDI", category: "Tech", logo: "/assets/logos/cimef.png", salaryMin: 1300000, salaryMax: 1800000, currency: "CFA", postedDate: "11/02/2026" },
];

const countries = ["Tous les pays", "Sénégal", "Mali", "Côte d'Ivoire", "Togo", "Bénin", "Burkina Faso"];
const categories = ["Toutes", "Tech", "Commerce", "Finance", "Management"];
const contractTypes = ["Tous", "CDI", "CDD"];

function formatSalary(min: number, max: number, currency: string) {
  if (currency === "CFA") return `${(min / 1000).toFixed(0)}k - ${(max / 1000).toFixed(0)}k ${currency}`;
  return `${min.toLocaleString()} - ${max.toLocaleString()} ${currency}`;
}

export default function EmploisPage() {
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState("Tous les pays");
  const [category, setCategory] = useState("Toutes");
  const [contractType, setContractType] = useState("Tous");

  const filteredJobs = useMemo(() => {
    return jobs.filter((j) => {
      const matchSearch =
        !search ||
        j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.company.toLowerCase().includes(search.toLowerCase()) ||
        j.city.toLowerCase().includes(search.toLowerCase());
      const matchCountry = country === "Tous les pays" || j.country === country;
      const matchCategory = category === "Toutes" || j.category === category;
      const matchContract = contractType === "Tous" || j.type === contractType;
      return matchSearch && matchCountry && matchCategory && matchContract;
    });
  }, [search, country, category, contractType]);

  const resetFilters = () => {
    setSearch("");
    setCountry("Tous les pays");
    setCategory("Toutes");
    setContractType("Tous");
  };

  const hasActiveFilters = search || country !== "Tous les pays" || category !== "Toutes" || contractType !== "Tous";

  return (
    <main>
      <Navbar />
      <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,91,255,.08),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(15,23,42,.05),transparent_60%)]" />
          {/* World map background - subtle outline */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.07]" aria-hidden>
            <svg
              viewBox="0 0 1000 500"
              className="h-full w-full min-h-[160%] min-w-[160%] object-cover text-slate-500"
              preserveAspectRatio="xMidYMid slice"
              fill="currentColor"
              fillOpacity="0.4"
              stroke="currentColor"
              strokeWidth="0.4"
              strokeOpacity="0.5"
            >
              {/* Simplified world map - continental shapes (equirectangular style) */}
              <path d="M 95,85 L 180,75 L 280,85 L 380,95 L 480,105 L 560,100 L 640,110 L 720,120 L 800,115 L 880,105 L 950,95 L 980,120 L 970,160 L 940,200 L 880,220 L 800,210 L 720,200 L 640,210 L 560,220 L 480,210 L 380,200 L 280,190 L 180,180 L 120,160 Z" />
              <path d="M 120,240 L 220,220 L 340,230 L 460,250 L 580,270 L 700,280 L 800,270 L 880,250 L 930,220 L 940,260 L 920,310 L 860,340 L 760,350 L 640,340 L 520,320 L 400,300 L 280,280 L 180,270 Z" />
              <path d="M 480,320 L 580,300 L 700,320 L 800,350 L 880,370 L 940,360 L 970,320 L 950,280 L 880,260 L 780,270 L 660,290 L 540,310 Z" />
              <path d="M 60,200 L 140,180 L 240,200 L 320,230 L 380,270 L 400,320 L 380,370 L 320,400 L 240,410 L 160,390 L 100,340 Z" />
              <path d="M 180,400 L 280,380 L 380,400 L 460,430 L 500,470 L 480,495 L 400,490 L 320,460 L 240,430 L 200,420 Z" />
              <path d="M 760,90 L 820,80 L 880,100 L 920,140 L 930,190 L 900,230 L 840,240 L 780,220 L 750,180 Z" />
              <path d="M 40,140 L 90,120 L 160,130 L 220,160 L 250,210 L 230,260 L 170,280 L 100,260 L 50,220 Z" />
            </svg>
          </div>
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
          <h1 className="text-center text-3xl font-extrabold tracking-tight text-slate-800 md:text-4xl">
            Liste des offres d&apos;emploi
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 md:text-lg">
            Découvrez les opportunités en Afrique francophone.
          </p>

          {/* Filter bar - inline, no sidebar */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Titre ou entreprise..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="min-w-[180px] flex-1 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500"
              >
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={contractType}
                onChange={(e) => setContractType(e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 outline-none focus:border-blue-500"
              >
                {contractTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Réinitialiser
                </button>
              )}
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {filteredJobs.length} offre{filteredJobs.length !== 1 ? "s" : ""} trouvée{filteredJobs.length !== 1 ? "s" : ""}
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredJobs.map((j, i) => (
              <div
                key={`${j.title}-${i}`}
                className="rounded-3xl border border-blue-100 bg-white/70 p-6 shadow-sm backdrop-blur transition hover:shadow-md"
              >
                <div className="flex items-center gap-2">
                  <div className="relative h-8 w-20">
                    <Image src={j.logo} alt={j.company} fill className="object-contain" />
                  </div>
                  <span className="text-xs font-medium text-slate-500">{j.category}</span>
                </div>
                <h2 className="mt-4 text-lg font-extrabold text-slate-900">{j.title}</h2>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                  <IconBriefcase className="h-4 w-4 flex-shrink-0 text-slate-400" />
                  {j.company}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-sm text-slate-600">
                  <IconPin className="h-4 w-4 flex-shrink-0 text-slate-400" />
                  <span>{j.city}, {j.country}</span>
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-slate-700">
                  <IconCurrency className="h-4 w-4 flex-shrink-0 text-slate-400" />
                  <span>{formatSalary(j.salaryMin, j.salaryMax, j.currency)}</span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <IconCalendar className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Publié le {j.postedDate}</span>
                </div>
                <div className="mt-5 inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold text-slate-900">
                  {j.type}
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <p className="mt-10 text-center text-slate-500">
              Aucune offre ne correspond à vos critères. Modifiez les filtres ou réinitialisez.
            </p>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
