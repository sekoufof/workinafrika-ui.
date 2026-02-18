// components/Hero.tsx
import Image from "next/image";

const chips = ["+ CDI", "Stage", "Remote", "Sénégal", "Côte d’Ivoire", "Mali"];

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

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100">
      {/* subtle page glow like original */}
      <div className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-blue-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[520px] w-[1050px] -translate-x-1/2 rounded-full bg-blue-200/30 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 md:px-6">
        {/* HERO CARD */}
        <div className="relative overflow-hidden rounded-[44px] bg-white/45 shadow-[0_25px_80px_rgba(15,23,42,0.10)] ring-1 ring-slate-200/60 backdrop-blur">
          {/* background image like the original (put your hero bg/pattern here) */}
          <Image
            src="/images/hero/hero-bg.png" // ✅ background image (pattern/sky)
            alt=""
            fill
            priority
            className="object-cover object-center opacity-95"
          />
          {/* soft white overlay */}
          <div className="absolute inset-0 bg-white/30" />

          <div className="relative grid grid-cols-12 gap-6 px-8 py-12 md:px-12 md:py-14">
            {/* LEFT */}
            <div className="col-span-12 pr-0 md:col-span-7 md:pr-8">
              <h1 className="text-[42px] font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-[58px]">
                Trouvez votre emploi
                <br />
                en Afrique
                <br />
                francophone
              </h1>

              <p className="mt-6 max-w-xl text-[16px] leading-7 text-slate-600 md:text-[18px]">
                Des milliers d’opportunités, des entreprises locales, une carrière
                en mouvement.
              </p>

              {/* SEARCH BAR (overlay on the hero image area like original) */}
              <div className="mt-10">
                <div className="relative">
                  <div className="relative z-10 flex w-full max-w-[880px] items-stretch overflow-hidden rounded-full bg-white/80 shadow-[0_20px_45px_rgba(15,23,42,0.16)] ring-1 ring-slate-200/60 backdrop-blur">
                    {/* field 1 */}
                    <div className="flex flex-1 items-center gap-3 px-6 py-4">
                      <IconSearch className="h-5 w-5 text-slate-500" />
                      <input
                        className="w-full bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                        placeholder="Métier, mots-clés..."
                      />
                    </div>

                    <div className="my-3 w-px bg-slate-200/70" />

                    {/* field 2 */}
                    <div className="flex flex-[0.9] items-center gap-3 px-6 py-4">
                      <IconPin className="h-5 w-5 text-slate-500" />
                      <input
                        className="w-full bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                        placeholder="Ville ou pays"
                      />
                    </div>

                    <div className="my-3 w-px bg-slate-200/70" />

                    {/* field 3 */}
                    <div className="flex flex-[0.8] items-center gap-3 px-6 py-4">
                      <IconBriefcase className="h-5 w-5 text-slate-500" />
                      <input
                        className="w-full bg-transparent text-[15px] text-slate-700 placeholder:text-slate-400 outline-none"
                        placeholder="Catégorie"
                      />
                    </div>

                    {/* button */}
                    <div className="p-2">
                      <button className="h-full min-h-[52px] rounded-full bg-gradient-to-r from-blue-600 to-blue-700 px-10 text-[15px] font-semibold text-white shadow-[0_14px_30px_rgba(37,99,235,0.35)] transition hover:brightness-110">
                        Rechercher
                      </button>
                    </div>
                  </div>

                  {/* subtle blur “trail” like original */}
                  <div className="pointer-events-none absolute -bottom-6 left-10 right-10 h-20 rounded-full bg-blue-300/20 blur-2xl" />
                </div>

                {/* CHIPS */}
                <div className="mt-5 flex flex-wrap gap-3">
                  {chips.map((c) => (
                    <button
                      key={c}
                      className="rounded-full bg-white/65 px-5 py-2 text-[14px] font-medium text-slate-700 shadow-[0_10px_25px_rgba(15,23,42,0.10)] ring-1 ring-slate-200/60 backdrop-blur transition hover:bg-white"
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* STATS */}
                <div className="mt-8 w-full max-w-[880px] overflow-hidden rounded-3xl bg-white/70 shadow-[0_25px_60px_rgba(15,23,42,0.12)] ring-1 ring-slate-200/60 backdrop-blur">
                  <div className="grid grid-cols-1 gap-0 md:grid-cols-3">
                    {/* stat 1 */}
                    <div className="flex items-center gap-4 px-7 py-6">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200/70">
                        <span className="text-lg">🗂️</span>
                      </div>
                      <div>
                        <div className="text-[22px] font-extrabold text-slate-900">
                          12 000+
                        </div>
                        <div className="text-[14px] text-slate-600">
                          offres actives
                        </div>
                        <div className="mt-1 text-[12px] text-slate-500">
                          Cunnar, Butiiness Anaiyal, Sénégal
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:block">
                      <div className="mx-auto h-full w-px bg-slate-200/70" />
                    </div>

                    {/* stat 2 */}
                    <div className="flex items-center gap-4 px-7 py-6">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200/70">
                        <span className="text-lg">🏢</span>
                      </div>
                      <div>
                        <div className="text-[22px] font-extrabold text-slate-900">
                          850+
                        </div>
                        <div className="text-[14px] text-slate-600">
                          entreprises
                        </div>
                      </div>
                    </div>

                    <div className="hidden md:block">
                      <div className="mx-auto h-full w-px bg-slate-200/70" />
                    </div>

                    {/* stat 3 */}
                    <div className="flex items-center gap-4 px-7 py-6">
                      <div className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 ring-1 ring-slate-200/70">
                        <span className="text-lg">🌍</span>
                      </div>
                      <div>
                        <div className="text-[22px] font-extrabold text-slate-900">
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

            {/* RIGHT (images like original: people + phone) */}
            <div className="relative col-span-12 hidden md:col-span-5 md:block">
              {/* top brand mark like original */}
              <div className="absolute right-8 top-4 flex items-center gap-3 opacity-95">
                <Image
                  src="/assets/hero/zoom.png" // ✅ small africa logo
                  alt="Workin Afrika"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
                <div className="text-[20px] font-extrabold tracking-wide text-blue-700">
                  WORKIN AFRIKA
                </div>
              </div>

              {/* people image behind phone */}
              <div className="absolute right-0 top-10 h-[260px] w-[520px]">
                <Image
                  src="" // ✅ second photo (people)
                  alt="Candidats"
                  fill
                  className="object-contain object-right"
                  priority
                />
              </div>

              {/* phone image (foreground) */}
              <div className="absolute right-6 top-[78px] h-[520px] w-[310px] drop-shadow-[0_30px_55px_rgba(15,23,42,0.30)]">
                <Image
                  src="/images/hero/phone.png" // ✅ phone
                  alt="Application Workin Afrika"
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* small job card behind phone (bottom-right) */}
              <div className="absolute right-2 top-[340px] h-[170px] w-[250px] rounded-2xl bg-white/75 shadow-[0_20px_45px_rgba(15,23,42,0.18)] ring-1 ring-slate-200/60 backdrop-blur">
                <div className="p-4">
                  <div className="flex items-center justify-between text-[12px] text-slate-500">
                    <span className="font-semibold text-slate-600">StarPlan</span>
                    <span>NOIA</span>
                  </div>
                  <div className="mt-2 text-[13px] font-semibold text-slate-800">
                    Développeur Fullstack React JS - Côte d’ivoire
                  </div>
                  <div className="mt-2 text-[12px] text-slate-500">
                    500 300,000 CFA • 1.5mnios
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[12px] text-slate-500">
                    <span>💳 220</span>
                    <span>• 12. portipaon</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* bottom spacing inside card like original */}
          <div className="h-6 md:h-10" />
        </div>
      </div>
    </section>
  );
}
