"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function MotDePasseOubliePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <section className="relative flex-1 flex items-center justify-center py-16 px-4">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-brand-50/30" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(46,91,255,.06),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(15,23,42,.04),transparent_50%)]" />

        <div className="w-full max-w-md">
          <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-8 shadow-soft backdrop-blur sm:p-10">
            <div className="text-center">
              <div className="mx-auto mb-6 flex justify-center">
                <div className="relative h-12 w-12">
                  <Image src="/assets/brand/logo.webp" alt="" fill className="object-contain" />
                </div>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Mot de passe oublié
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Entrez votre email pour recevoir un lien de réinitialisation
              </p>
            </div>

            <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="vous@exemple.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand-500 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              >
                Envoyer le lien
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              <Link href="/connexion" className="font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                ← Retour à la connexion
              </Link>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
