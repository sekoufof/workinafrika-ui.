"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-slate-200/70 bg-white/70 backdrop-blur">
        <div className="container-wa flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-9 w-9">
              <Image
                src="/assets/brand/logo.webp"
                alt="WorkIn Afrika"
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="text-sm font-extrabold tracking-wide md:text-base">
              WORKIN AFRIKA
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" href="/">
              Accueil
            </Link>
            <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" href="/emplois">
              Emplois
            </Link>
            <Link className="text-sm font-medium text-slate-700 hover:text-slate-900" href="/contacts">
              À propos
            </Link>
            <Link
              href="/connexion"
              className="rounded-full border border-blue-200 bg-white px-5 py-2 text-sm font-semibold text-slate-800 shadow-sm hover:bg-slate-50"
            >
              S&apos;identifier
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {menuOpen ? "Fermer" : "Menu"}
          </button>
        </div>

        {/* Mobile menu panel */}
        {menuOpen && (
          <div className="md:hidden border-t border-slate-200/70 bg-white/95 backdrop-blur">
            <nav className="container-wa flex flex-col gap-1 py-4">
              <Link
                href="/"
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link
                href="/emplois"
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setMenuOpen(false)}
              >
                Emplois
              </Link>
              <Link
                href="/contacts"
                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                onClick={() => setMenuOpen(false)}
              >
                À propos
              </Link>
              <Link
                href="/connexion"
                className="mx-4 mt-2 rounded-full border border-blue-200 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800 hover:bg-slate-50"
                onClick={() => setMenuOpen(false)}
              >
                S&apos;identifier
              </Link>
            </nav>
          </div>
        )}
      </header>
      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-16" />
    </>
  );
}
