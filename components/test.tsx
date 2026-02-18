import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background like original (gradient + pattern + vignette) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[#F5F7FF]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,91,255,.16),transparent_58%),radial-gradient(ellipse_at_bottom,rgba(15,23,42,.06),transparent_62%)]" />
        <div
          className="absolute inset-0 opacity-[0.22]"
          style={{
            backgroundImage: "url(/assets/hero/hero-bg.png)",
            backgroundSize: "1100px",
            backgroundPosition: "center",
          }}
        />
        {/* vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_220px_rgba(15,23,42,.10)]" />
      </div>

      <div className="container-wa pt-14 pb-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr]">
          {/* Left */}
          <div>
            <h1 className="text-[44px] font-extrabold leading-[1.05] tracking-tight text-slate-900 md:text-[54px]">
              Trouvez votre emploi <br />
              en Afrique <br />
              francophone
            </h1>

            <p className="mt-5 max-w-xl text-[16px] leading-7 text-slate-600">
              Des milliers d’opportunités, des entreprises locales, <br />
              une carrière en mouvement.
            </p>

            {/* Search pill (IDENTIQUE: 3 champs + bouton à droite) */}
            <div className="mt-10">
              <div className="relative w-full max-w-[720px]">
                <div className="flex items-center rounded-full bg-white/90 shadow-[0_18px_45px_rgba(15,23,42,.18)] ring-1 ring-blue-100/70 backdrop-blur">
                  {/* Champ 1 */}
                  <div className="flex items-center gap-3 px-6 py-5 w-[40%]">
                    <span className="text-slate-400">🔎</span>
                    <input
                      className="w-full bg-transparent text-[14px] text-slate-700 placeholder:text-slate-400 outline-none"
                      placeholder="Métier, mots-clés..."
                    />
                  </div>

                  <div className="h-10 w-px bg-slate-200/80" />

                  {/* Champ 2 */}
                  <div className="flex items-center gap-3 px-6 py-5 w-[30%]">
                    <span className="text-slate-400">📍</span>
                    <input
                      className="w-full bg-transparent text-[14px] text-slate-700 placeholder:text-slate-400 outline-none"
                      placeholder="Ville ou pays"
                    />
                  </div>

                  <div className="h-10 w-px bg-slate-200/80" />

                  {/* Champ 3 */}
                  <div className="flex items-center gap-3 px-6 py-5 w-[30%]">
                    <span className="text-slate-400">🗂️</span>
                    <input
                      className="w-full bg-transparent text-[14px] text-slate-700 placeholder:text-slate-400 outline-none"
                      placeholder="Catégorie"
                    />
                  </div>

                  {/* Bouton intégré à droite */}
                  <div className="pr-3">
                    <button className="h-[54px] w-[170px] rounded-full bg-[#2F5CAA] text-white text-[15px] font-semibold shadow-[0_16px_28px_rgba(46,91,255,.30)] hover:bg-[#244FA0]">
                      Rechercher
                    </button>
                  </div>
                </div>
              </div>

              {/* Chips line */}
              <div className="mt-5 flex flex-wrap gap-3">
                {["+ CDI", "Stage", "Remote", "Sénégal", "Côte d’Ivoire", "Mali"].map(
                  (t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/75 px-4 py-2 text-[13px] text-slate-600 ring-1 ring-blue-100/60 shadow-sm"
                    >
                      {t}
                    </span>
                  )
                )}
              </div>

              {/* Stats bar (translucent panel like original) */}
              <div className="mt-6 w-full max-w-[720px] rounded-2xl bg-white/55 px-6 py-4 ring-1 ring-blue-100/60 backdrop-blur shadow-[0_14px_38px_rgba(15,23,42,.12)]">
                <div className="grid gap-4 sm:grid-cols-3">
                  <Stat
                    icon="🗂️"
                    value="12 000+"
                    label="offres actives"
                    sub="Cunnar, Business Anaiyal, Sénégal"
                  />
                  <Stat icon="🏢" value="850+" label="entreprises" />
                  <Stat icon="🗺️" value="23" label="pays" sub="couverts" />
                </div>
              </div>
            </div>
          </div>

          {/* Right montage (people + phone + overlays) */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="relative">
              {/* People */}
              <div className="absolute left-0 top-4 z-10 w-[620px]">
                <Image
                  src="/assets/hero/two.jpg"
                  
                  alt="People"
                  width={800}
                  height={600}
                  className="h-auto w-full object-contain drop-shadow-[0_30px_70px_rgba(15,23,42,.22)]"
                  priority
                />
              </div>

              {/* Phone */}
              <div className="relative ml-auto w-[330px] z-20">
                <Image
                  src=""
                  alt="WorkIn Afrika App"
                  width={900}
                  height={1400}
                  className="h-auto w-full object-contain drop-shadow-[0_30px_80px_rgba(15,23,42,.26)]"
                  priority
                />
              </div>

              {/* Phone zoom overlay */}
              <div className="absolute right-10 top-[210px] z-30 w-[240px]">
                <Image
                  src=""
                  alt="Phone Zoom"
                  width={800}
                  height={500}
                  className="h-auto w-full object-contain drop-shadow-[0_22px_55px_rgba(15,23,42,.22)]"
                />
              </div>

              {/* Small person overlay */}
              <div className="absolute right-[140px] top-[250px] z-40 w-[70px]">
                <Image
                  src=""
                  alt="Small person"
                  width={240}
                  height={240}
                  className="h-auto w-full object-contain drop-shadow-[0_18px_38px_rgba(15,23,42,.20)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({
  icon,
  value,
  label,
  sub,
}: {
  icon: string;
  value: string;
  label: string;
  sub?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/70 ring-1 ring-blue-100/60">
        <span className="text-[16px]">{icon}</span>
      </div>
      <div>
        <div className="flex items-baseline gap-2">
          <div className="text-[22px] font-extrabold text-slate-900">
            {value}
          </div>
          <div className="text-[13px] text-slate-600">{label}</div>
        </div>
        {sub ? <div className="text-[12px] text-slate-500">{sub}</div> : null}
      </div>
    </div>
  );
}
