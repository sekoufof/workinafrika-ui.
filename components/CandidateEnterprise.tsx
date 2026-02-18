import Image from "next/image";

function IconUser(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      {/* Square outline */}
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
      />
      {/* Person icon inside */}
      <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" fill="none" />
      <path
        d="M7 18c0-2.5 2.2-4.5 5-4.5s5 2 5 4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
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

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="container-wa">
      <h2 className="text-center text-[34px] font-extrabold tracking-tight text-slate-800 md:text-[40px]">
        {title}
      </h2>
    </div>
  );
}

export default function CandidateEnterprise() {
  return (
    <section className="relative py-8 sm:py-12 md:py-14">
      {/* Fond global (léger + texture comme la maquette) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,91,255,.10),transparent_58%),radial-gradient(ellipse_at_bottom,rgba(15,23,42,.05),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage: "url(/assets/background/pattern-afrique.png)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />
      </div>

      <SectionTitle title="Categories" />

      <div className="container-wa mt-6 sm:mt-8 md:mt-10">
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
          {/* ===================== CANDIDAT ===================== */}
          <div
            className={[
              "relative overflow-hidden rounded-[26px]",
              "border border-white/40",
              "bg-[#2F5CAA]",
              "shadow-[0_22px_60px_rgba(15,23,42,.20)]",
            ].join(" ")}
          >
            {/* Texture interne (filigram visible comme original) */}
            <div
              className="absolute inset-0 opacity-[0.35]"
              style={{
                backgroundImage: "url(/assets/background/pattern-afrique.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                mixBlendMode: "screen",
              }}
            />
            {/* voile léger pour adoucir */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,.05),transparent_55%)]" />

            <div className="relative p-5 sm:p-6 md:p-8 pb-8 sm:pb-10 md:pb-8">
              {/* Header: icône + titre (proche original) */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-white/12 ring-1 ring-white/20">
                  <IconUser className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                </div>

                <div className="text-[28px] sm:text-[32px] md:text-[34px] font-extrabold leading-none text-white">
                  Candidat
                </div>
              </div>

              <div className="mt-4 sm:mt-5 flex flex-col md:grid md:grid-cols-[1.15fr_.85fr] gap-4 sm:gap-6 items-start">
                {/* Texte */}
                <div className="text-white w-full md:w-auto">
                  <p className="text-[16px] sm:text-[17px] md:text-[18px] font-bold text-white">
                    Vous cherchez un emploi ?
                  </p>

                  <ul className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 text-[14px] sm:text-[15px] text-white/85">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="mt-[8px] h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] rounded-full bg-white/70 flex-shrink-0" />
                      <span>Déposez votre CV et postulez en 2 min</span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="mt-[8px] h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] rounded-full bg-white/70 flex-shrink-0" />
                      <span>Explorez des milliers d&apos;offres locales</span>
                    </li>
                  </ul>

                  {/* Bouton (forme + style comme la maquette) */}
                  <button
                    className={[
                      "mt-5 sm:mt-6 w-full sm:w-auto inline-flex items-center justify-center",
                      "h-[42px] sm:h-[44px] px-6 sm:px-8 rounded-[12px] sm:rounded-[14px]",
                      "bg-white text-[#2F5CAA] font-semibold text-[13px] sm:text-[14px]",
                      "shadow-[0_12px_24px_rgba(15,23,42,.20)]",
                      "ring-1 ring-[#2F5CAA]/20",
                      "hover:bg-slate-50 transition-colors",
                    ].join(" ")}
                  >
                    Créer un compte
                  </button>
                </div>

                {/* Image (plus grande + position comme original) */}
                <div className="relative -mt-2 md:-mt-4 w-full md:w-auto flex justify-center md:justify-end">
                  {/* On la met “posée” à droite, plus visible */}
                  <div className="relative h-[180px] w-[200px] sm:h-[200px] sm:w-[220px] md:h-[240px] md:w-[260px] lg:h-[260px] lg:w-[280px] overflow-visible">
                    <Image
                      src="/assets/cards/two.png"
                      alt="Candidate"
                      fill
                      className="object-contain drop-shadow-[0_28px_55px_rgba(15,23,42,.30)]"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===================== ENTREPRISE ===================== */}
          <div
            className={[
              "relative overflow-hidden rounded-[26px]",
              "border border-blue-200/40",
              "bg-white",
              "shadow-[0_18px_55px_rgba(15,23,42,.14)]",
            ].join(" ")}
          >
            {/* Texture interne légère (filigram visible comme original) */}
            <div
              className="absolute inset-0 opacity-[0.25]"
              style={{
                backgroundImage: "url(/assets/background/pattern-afrique.png)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                mixBlendMode: "multiply",
              }}
            />
            {/* voile clair */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(46,91,255,.05),transparent_55%)]" />

            <div className="relative p-5 sm:p-6 md:p-8 pb-8 sm:pb-10 md:pb-8">
              {/* Header: petite pastille + titre bleu */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl bg-blue-50 ring-1 ring-blue-100">
                  <IconBriefcase className="h-5 w-5 sm:h-6 sm:w-6 text-[#2F5CAA]" />
                </div>

                <div className="text-[28px] sm:text-[32px] md:text-[34px] font-extrabold leading-none text-[#2F5CAA]">
                  Entreprise
                </div>
              </div>

              <div className="mt-4 sm:mt-5 flex flex-col md:grid md:grid-cols-[1.15fr_.85fr] gap-4 sm:gap-6 items-start">
                {/* Texte */}
                <div className="w-full md:w-auto">
                  <p className="text-[16px] sm:text-[17px] md:text-[18px] font-bold text-[#2F5CAA]">
                    Vous recrutez en Afrique ?
                  </p>

                  <ul className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 text-[14px] sm:text-[15px] text-slate-600">
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="mt-[8px] h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] rounded-full bg-[#2F5CAA]/60 flex-shrink-0" />
                      <span>Diffusez vos annonces en quelques clics</span>
                    </li>
                    <li className="flex items-start gap-2.5 sm:gap-3">
                      <span className="mt-[8px] h-[6px] w-[6px] sm:h-[7px] sm:w-[7px] rounded-full bg-[#2F5CAA]/60 flex-shrink-0" />
                      <span>Accédez à une CVthèque qualifiée</span>
                    </li>
                  </ul>

                  {/* Bouton: plus “maquette” */}
                  <button
                    className={[
                      "mt-5 sm:mt-6 w-full sm:w-auto inline-flex items-center justify-center",
                      "h-[42px] sm:h-[44px] px-6 sm:px-8 rounded-[12px] sm:rounded-[14px]",
                      "bg-[#2F5CAA] text-white font-semibold text-[13px] sm:text-[14px]",
                      "shadow-[0_12px_24px_rgba(46,91,255,.25)]",
                      "hover:bg-[#244FA0] transition-colors",
                    ].join(" ")}
                  >
                    Déposer une offre
                  </button>
                </div>

                {/* Image entreprise (plus grande + plus visible) */}
                <div className="relative -mt-2 md:-mt-4 w-full md:w-auto flex justify-center md:justify-end">
                  <div className="relative h-[180px] w-[200px] sm:h-[200px] sm:w-[220px] md:h-[240px] md:w-[260px] lg:h-[260px] lg:w-[280px] overflow-visible">
                    <Image
                      src="/assets/cards/one.png"
                      alt="Entreprise"
                      fill
                      className="object-contain drop-shadow-[0_26px_50px_rgba(15,23,42,.22)]"
                      priority
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
