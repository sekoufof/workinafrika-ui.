"use client";

import Image from "next/image";
import Link from "next/link";

function IconPhone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconApple(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  );
}

function IconPlayStore(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M3 20.5v-17c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.24-.84-.76-.84-1.35m13.81-5.38L6.05 21.34l6.88-6.88-1.07-1.06m3.35-4.31c.34.27.59.69.59 1.19 0 .5-.25.92-.58 1.19L14 12l5.17-3.69M6.05 2.66l10.81 6.35-1.07 1.06L6.05 2.66Z" />
    </svg>
  );
}

function IconChevronUp(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m18 15-6-6-6 6" />
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative mt-10 overflow-hidden">
      {/* Deep blue background with pattern */}
      <div className="absolute inset-0 bg-[#2347A3]" />
      <div
        className="absolute inset-0 opacity-[0.25]"
        style={{
          backgroundImage: "url(/assets/background/pattern-afrique.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Main footer content */}
      <div className="container-wa relative py-8 sm:py-10 md:py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          {/* Column 1: Logo & Brand */}
          <div className="flex flex-row items-center justify-center gap-2 text-center sm:justify-start sm:flex-col sm:items-start lg:col-span-1">
            <div className="relative h-12 w-12 flex-shrink-0 sm:h-14 sm:w-14">
              <Image
                src="/assets/brand/logo.webp"
                alt="WorkIn Afrika"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-lg font-extrabold tracking-wide text-white sm:text-xl">
              WORKIN AFRIKA
            </span>
          </div>

          {/* Column 2: Qui sommes-nous ? */}
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Qui sommes-nous ?
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-sm text-white/80 hover:text-white">
                  Site corporate
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/80 hover:text-white">
                  Etude Workin Afrika
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/80 hover:text-white">
                  Politiques & confidentialités
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Partenariats offres */}
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Partenariats offres
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="#" className="text-sm text-white/80 hover:text-white">
                  Nous rejoindre ?
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/80 hover:text-white">
                  Service de conseil
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-white/80 hover:text-white">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: App downloads */}
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Commencez en quelques secondes
            </h3>
            <div className="mt-4 flex flex-col items-center gap-3 sm:items-start">
              <a
                href="#"
                className="inline-flex w-full max-w-[280px] items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-white/20 sm:max-w-none sm:justify-start"
              >
                <IconApple className="h-6 w-6 flex-shrink-0" />
                Télécharger sur Apple Store
              </a>
              <a
                href="#"
                className="inline-flex w-full max-w-[280px] items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-3 text-sm font-medium text-white ring-1 ring-white/20 hover:bg-white/20 sm:max-w-none sm:justify-start"
              >
                <IconPlayStore className="h-6 w-6 flex-shrink-0" />
                Télécharger sur PlayStore
              </a>
            </div>
          </div>

          {/* Column 5: Contact */}
          <div className="text-center sm:text-left">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/90">
              Vous avez une question ?
            </h3>
            <a
              href="#"
              className="mx-auto mt-4 inline-flex w-full max-w-[280px] items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-orange-600 sm:mx-0 sm:max-w-none sm:justify-start"
            >
              <IconPhone className="h-5 w-5" />
              Contactez-nous
            </a>
          </div>
        </div>

        {/* Bottom bar: Copyright + Scroll to top */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/20 pt-6 sm:flex-row">
          <p className="text-center text-xs text-white/70 sm:text-left">
            © 2026 Workin Afrika. All Right Reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-400/80 text-white hover:bg-blue-400"
            aria-label="Retour en haut"
          >
            <IconChevronUp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
