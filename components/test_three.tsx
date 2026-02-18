// components/Hero.tsx
import Image from "next/image";

const chips = [
  { label: "+ CDI", active: false },
  { label: "Stage", active: false },
  { label: "Remote", active: true },
  { label: "Sénégal", active: false },
  { label: "Côte d'Ivoire", active: false },
  { label: "Mali", active: false },
];

function IconSearch(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M16.3 16.3 21 21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconPin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

function IconBriefcase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M8 7V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M5 8h14a2 2 0 0 1 2 2v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-7a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M3 13h18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconEnvelope(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M4 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconBuilding(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M3 21h18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M5 21V7l8-4v18"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M19 21V11l-6-4"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M9 9h.01M9 15h.01M9 12h.01"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconGlobe(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <path
        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-blue-50 via-blue-50/50 to-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <Image
          src="/pattern-afrique.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-8 md:px-6 lg:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          {/* LEFT CONTENT */}
          <div className="lg:col-span-7">
            {/* Main Heading */}
            <h1 className="text-[36px] font-extrabold leading-[1.1] tracking-tight text-slate-900 md:text-[48px] lg:text-[56px]">
              Trouvez votre emploi
              <br />
              en Afrique francophone
            </h1>

            {/* Subtitle */}
            <p className="mt-4 text-[16px] leading-relaxed text-slate-600 md:text-[17px] lg:mt-6">
              Des milliers d'opportunités, des entreprises locales, une carrière
              en mouvement.
            </p>

            {/* SEARCH BAR */}
            <div className="mt-8 md:mt-10">
              <div className="relative z-10 flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] md:flex-row md:rounded-full">
                {/* Field 1 - Job/Keywords */}
                <div className="flex flex-1 items-center gap-3 border-b border-slate-200 px-5 py-4 md:border-b-0 md:border-r md:px-6">
                  <IconSearch className="h-5 w-5 flex-shrink-0 text-slate-500" />
                  <input
                    type="text"
                    className="w-full bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                    placeholder="Métier, mots-clés..."
                  />
                </div>

                {/* Field 2 - Location */}
                <div className="flex flex-1 items-center gap-3 border-b border-slate-200 px-5 py-4 md:border-b-0 md:border-r md:px-6">
                  <IconPin className="h-5 w-5 flex-shrink-0 text-slate-500" />
                  <input
                    type="text"
                    className="w-full bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                    placeholder="Ville ou pays"
                  />
                </div>

                {/* Field 3 - Category */}
                <div className="flex flex-1 items-center gap-3 px-5 py-4 md:px-6">
                  <IconBriefcase className="h-5 w-5 flex-shrink-0 text-slate-500" />
                  <input
                    type="text"
                    className="w-full bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                    placeholder="Catégorie"
                  />
                </div>

                {/* Search Button */}
                <div className="p-2 md:p-2.5">
                  <button className="h-full w-full min-h-[48px] rounded-full bg-blue-600 px-8 text-[15px] font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl md:w-auto">
                    Rechercher
                  </button>
                </div>
              </div>

              {/* FILTER CHIPS */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                {chips.map((chip) => (
                  <button
                    key={chip.label}
                    className={`rounded-full px-4 py-2 text-[14px] font-medium transition-all ${
                      chip.active
                        ? "bg-blue-600 text-white shadow-md"
                        : "bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                    }`}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              {/* STATISTICS CARDS */}
              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
                {/* Stat 1 - Offers */}
                <div className="rounded-2xl bg-white p-5 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100">
                      <IconEnvelope className="h-6 w-6 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[24px] font-extrabold text-slate-900">
                        12 000+
                      </div>
                      <div className="text-[14px] text-slate-600">
                        offres actives
                      </div>
                      <div className="mt-1.5 text-[12px] text-slate-500">
                        Cunnar, Business Analysis, Sénégal
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stat 2 - Companies */}
                <div className="rounded-2xl bg-white p-5 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <IconBuilding className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[24px] font-extrabold text-slate-900">
                        850+
                      </div>
                      <div className="text-[14px] text-slate-600">
                        entreprises
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stat 3 - Countries */}
                <div className="rounded-2xl bg-white p-5 shadow-md">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <IconGlobe className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-[24px] font-extrabold text-slate-900">
                        23
                      </div>
                      <div className="text-[14px] text-slate-600">
                        pays couverts
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL AREA */}
          <div className="relative hidden lg:col-span-5 lg:block">
            {/* Logo - Top Right */}
            <div className="absolute right-0 top-0 z-20 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-3 shadow-lg">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-100">
                <IconGlobe className="h-5 w-5 text-blue-600" />
              </div>
              <div className="text-[16px] font-extrabold tracking-wide text-blue-700">
                WORKIN AFRIKA
              </div>
            </div>

            {/* People Image */}
            <div className="absolute right-0 top-16 h-[280px] w-[500px]">
              <Image
                src="/assets/hero/people_smiling.png"
                alt="Candidats"
                fill
                className="object-contain object-right"
                priority
              />
            </div>

            {/* Phone Mockup */}
            <div className="absolute right-8 top-32 z-10 h-[500px] w-[280px] drop-shadow-2xl">
              <Image
                src="/assets/hero/zoom.png"
                alt="Application Workin Afrika"
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Job Card - Floating */}
            <div className="absolute right-4 top-[420px] z-20 w-[260px] rounded-2xl bg-white p-5 shadow-xl">
              <div className="flex items-center justify-between text-[12px] text-slate-500">
                <span className="font-semibold text-slate-700">StarPlan</span>
                <span>NOIA</span>
              </div>
              <div className="mt-2.5 text-[14px] font-semibold leading-snug text-slate-800">
                Développeur Fullstack React JS - Côte d'ivoire
              </div>
              <div className="mt-2 text-[12px] text-slate-500">
                500 300,000 CFA - 1.5mnios
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-slate-500">
                <span>💳 220</span>
                <span>• 12. portipaon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
