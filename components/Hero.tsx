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

function IconWorldMap(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* Outer circle */}
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
      />
      {/* Grid lines - horizontal (latitude) */}
      <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      <line x1="3" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      {/* Grid lines - vertical (longitude) */}
      <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="0.7" opacity="0.3" />
      
      {/* Europe continent (top, connected to Africa) */}
      <path
        d="M10 6.5c0.5-0.3 1.2-0.4 1.8-0.2 0.6 0.2 1.1 0.7 1.3 1.3 0.2 0.6 0.1 1.2-0.2 1.7-0.3 0.5-0.8 0.8-1.3 0.9-0.5 0.1-1-0.1-1.4-0.4-0.4-0.3-0.7-0.8-0.7-1.3 0-0.5 0.3-1 0.7-1.3 0.4-0.3 0.9-0.4 1.3-0.5"
        stroke="currentColor"
        strokeWidth="1.2"
        fill="currentColor"
        fillOpacity="0.25"
        strokeLinejoin="round"
      />
      
      {/* Africa continent (prominent, centered) */}
      <path
        d="M10.5 9.5c-0.7 0-1.3 0.3-1.7 0.8-0.4 0.5-0.6 1.2-0.4 1.9 0.2 0.7 0.7 1.3 1.4 1.5 0.7 0.2 1.5 0.2 2.1 0.5 0.6 0.3 1 0.9 1 1.5 0 0.6-0.4 1.2-1 1.5-0.6 0.3-1.3 0.3-1.9 0.1-0.6-0.2-1.1-0.7-1.3-1.3-0.2-0.6 0-1.3 0.4-1.8 0.4-0.5 1-0.9 1.7-1 0.7-0.1 1.4 0.1 1.9 0.5"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="currentColor"
        fillOpacity="0.3"
        strokeLinejoin="round"
      />
      
      {/* Connection between Europe and Africa */}
      <path
        d="M11 8.5L11 9.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      
      {/* Dots scattered across continents (location markers) */}
      <circle cx="10.5" cy="7.5" r="0.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="12.5" cy="8" r="0.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="11" cy="10.5" r="0.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="13" cy="11" r="0.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="10.5" cy="12.5" r="0.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="12.5" cy="13.5" r="0.6" fill="currentColor" fillOpacity="0.5" />
      <circle cx="11.5" cy="15" r="0.6" fill="currentColor" fillOpacity="0.5" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-white">
      {/* Background pattern layer - filigrams highly visible like original */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/assets/background/pattern-afrique.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.9
        }}
      />
      {/* Light colored overlay to create soft blue-grey tone while preserving pattern visibility */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50/50 via-slate-50/30 to-blue-50/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8 md:px-6 lg:pb-16 lg:pt-12">
        <div className="relative">
          {/* SMILING PEOPLE IMAGE - Responsive positioning */}
          <div className="absolute right-0 top-[-20px] z-5 hidden h-[120px] w-[240px] sm:right-[50px] sm:top-[-30px] sm:block sm:h-[160px] sm:w-[320px] md:right-[100px] md:top-[-40px] md:h-[180px] md:w-[360px] lg:right-[150px] lg:h-[200px] lg:w-[400px]">
            <Image
              src="/assets/hero/people_smiling.png"
              alt="Smiling people"
              fill
              className="object-contain object-left"
              priority
            />
          </div>

          {/* PHONE IMAGE - Responsive positioning */}
          <div className="absolute right-0 top-[20px] z-0 hidden h-[300px] w-[200px] sm:top-[10px] sm:block sm:h-[400px] sm:w-[280px] md:top-[-20px] md:h-[500px] md:w-[350px] lg:top-[-60px] lg:h-[600px] lg:w-[450px]">
            <Image
              src="/assets/hero/zoom.png"
              alt="Phone mockup"
              fill
              className="object-contain object-right"
              priority
            />
          </div>

          {/* LEFT CONTENT - centered on mobile, left-aligned from md up */}
          <div className="relative z-10 mt-0 text-center sm:mt-2 md:mt-4 md:text-left lg:max-w-[55%] lg:mt-6">
            {/* Main Heading */}
            <h1 className="text-[28px] font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-[36px] md:text-[42px] lg:text-[56px]">
              Trouvez votre emploi
              <br />
              en Afrique francophone
            </h1>

            {/* Subtitle */}
            <p className="mt-3 text-[14px] leading-relaxed text-slate-600 sm:mt-4 sm:text-[15px] md:text-[16px] lg:mt-6 lg:text-[17px]">
              Des milliers d'opportunités, des entreprises locales, une carrière
              en mouvement.
            </p>
          </div>

          {/* SEARCH BAR - Fully responsive */}
          <div className="relative z-20 mt-6 sm:mt-8 md:mt-10 lg:mt-14">
            <div className="relative flex w-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(0,0,0,0.12)] sm:rounded-2xl md:flex-row md:rounded-full lg:max-w-[95%]">
              {/* Field 1 - Job/Keywords */}
              <div className="flex flex-1 items-center gap-2 border-b border-slate-200 px-4 py-3 sm:gap-3 sm:px-5 sm:py-4 md:border-b-0 md:border-r md:px-6">
                <IconSearch className="h-4 w-4 flex-shrink-0 text-slate-500 sm:h-5 sm:w-5" />
                <input
                  type="text"
                  className="w-full bg-transparent text-[14px] text-slate-700 placeholder:text-slate-400 outline-none sm:text-[15px]"
                  placeholder="Métier, mots-clés..."
                />
              </div>

              {/* Field 2 - Location */}
              <div className="flex flex-1 items-center gap-2 border-b border-slate-200 px-4 py-3 sm:gap-3 sm:px-5 sm:py-4 md:border-b-0 md:border-r md:px-6">
                <IconPin className="h-4 w-4 flex-shrink-0 text-slate-500 sm:h-5 sm:w-5" />
                <input
                  type="text"
                  className="w-full bg-transparent text-[14px] text-slate-700 placeholder:text-slate-400 outline-none sm:text-[15px]"
                  placeholder="Ville ou pays"
                />
              </div>

              {/* Field 3 - Category */}
              <div className="flex flex-1 items-center gap-2 px-4 py-3 sm:gap-3 sm:px-5 sm:py-4 md:px-6">
                <IconBriefcase className="h-4 w-4 flex-shrink-0 text-slate-500 sm:h-5 sm:w-5" />
                <input
                  type="text"
                  className="w-full bg-transparent text-[14px] text-slate-700 placeholder:text-slate-400 outline-none sm:text-[15px]"
                  placeholder="Catégorie"
                />
              </div>

              {/* Search Button */}
              <div className="p-2 sm:p-2.5">
                <button className="h-full w-full min-h-[44px] rounded-full bg-blue-600 px-6 text-[14px] font-semibold text-white shadow-lg transition-all hover:bg-blue-700 hover:shadow-xl sm:min-h-[48px] sm:px-8 sm:text-[15px] md:w-auto">
                  Rechercher
                </button>
              </div>
            </div>

            {/* FILTER CHIPS - Responsive */}
            <div className="mt-4 flex flex-wrap gap-2 sm:mt-5 sm:gap-2.5 lg:max-w-[95%]">
              {chips.map((chip) => (
                <button
                  key={chip.label}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-medium transition-all sm:px-4 sm:py-2 sm:text-[14px] ${
                    chip.active
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-white text-slate-700 shadow-sm hover:bg-slate-50"
                  }`}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            {/* STATISTICS CARDS - Fully responsive */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3 md:gap-5 lg:max-w-[95%]">
              {/* Stat 1 - Offers */}
              <div className="rounded-xl bg-white p-4 shadow-md sm:rounded-2xl sm:p-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100 sm:h-12 sm:w-12 sm:rounded-xl">
                    <IconEnvelope className="h-5 w-5 text-orange-600 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[20px] font-extrabold text-slate-900 sm:text-[24px]">
                      12 000+
                    </div>
                    <div className="text-[13px] text-slate-600 sm:text-[14px]">
                      offres actives
                    </div>
                    <div className="mt-1 text-[11px] text-slate-500 sm:mt-1.5 sm:text-[12px]">
                      Cunnar, Business Analysis, Sénégal
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat 2 - Companies */}
              <div className="rounded-xl bg-white p-4 shadow-md sm:rounded-2xl sm:p-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 sm:h-12 sm:w-12 sm:rounded-xl">
                    <IconBuilding className="h-5 w-5 text-blue-600 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[20px] font-extrabold text-slate-900 sm:text-[24px]">
                      850+
                    </div>
                    <div className="text-[13px] text-slate-600 sm:text-[14px]">
                      entreprises
                    </div>
                  </div>
                </div>
              </div>

              {/* Stat 3 - Countries */}
              <div className="rounded-xl bg-white p-4 shadow-md sm:rounded-2xl sm:p-5">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 sm:h-12 sm:w-12 sm:rounded-xl">
                    <IconWorldMap className="h-5 w-5 text-blue-600 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[20px] font-extrabold text-slate-900 sm:text-[24px]">
                      23
                    </div>
                    <div className="text-[13px] text-slate-600 sm:text-[14px]">
                      pays couverts
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL AREA - Responsive job card */}
          <div className="relative mt-8 hidden sm:mt-10 sm:block lg:mt-0">
            {/* Job Card - Floating - Visible on tablet and desktop */}
            <div className="absolute right-0 top-0 z-25 w-[280px] rounded-2xl bg-white p-4 shadow-xl md:right-4 md:w-[260px] lg:top-[520px]">
              <div className="flex items-center justify-between text-[11px] text-slate-500 sm:text-[12px]">
                <span className="font-semibold text-slate-700">StarPlan</span>
                <span>NOIA</span>
              </div>
              <div className="mt-2 text-[13px] font-semibold leading-snug text-slate-800 sm:mt-2.5 sm:text-[14px]">
                Développeur Fullstack React JS - Côte d'ivoire
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500 sm:mt-2 sm:text-[12px]">
                500 300,000 CFA - 1.5mnios
              </div>
              <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 sm:mt-3 sm:text-[12px]">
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
