"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

function IconLinkedIn(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function IconGoogle(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

function IconPerson(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconBriefcase(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

const PAYS_OPTIONS = [
  "Sénégal", "Mali", "Côte d'Ivoire", "Bénin", "Togo", "Burkina Faso", "Niger", "Guinée",
  "Cameroun", "Congo", "RDC", "Autre",
];

const GENRE_OPTIONS = [
  { value: "", label: "Sélectionnez votre genre" },
  { value: "homme", label: "Homme" },
  { value: "femme", label: "Femme" },
  { value: "autre", label: "Autre" },
  { value: "np", label: "Ne pas préciser" },
];

const TAILLE_ENTREPRISE = [
  { value: "", label: "Sélectionnez la taille" },
  { value: "1-10", label: "1-10 employés" },
  { value: "11-50", label: "11-50 employés" },
  { value: "51-200", label: "51-200 employés" },
  { value: "201-500", label: "201-500 employés" },
  { value: "500+", label: "500+ employés" },
];

type InscriptionType = "candidat" | "employeur";

export default function InscriptionPage() {
  const [type, setType] = useState<InscriptionType>("candidat");

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <section className="relative flex-1 flex items-center justify-center py-12 px-4">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-slate-50 via-white to-brand-50/30" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(46,91,255,.06),transparent_50%),radial-gradient(ellipse_at_bottom_left,rgba(15,23,42,.04),transparent_50%)]" />

        <div className="w-full max-w-2xl">
          <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-soft backdrop-blur sm:p-10">
            <div className="text-center">
              <div className="mx-auto mb-4 flex justify-center">
                <div className="relative h-12 w-12">
                  <Image src="/assets/brand/logo.webp" alt="" fill className="object-contain" />
                </div>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Créer un compte
              </h1>
              <p className="mt-2 text-sm text-slate-500">
                Rejoignez WorkIn Afrika en quelques clics
              </p>
            </div>

            {/* Type: Candidat | Employeur */}
            <div className="mt-6 flex gap-2 rounded-xl bg-slate-100 p-1.5">
              <button
                type="button"
                onClick={() => setType("candidat")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                  type === "candidat"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-800"
                }`}
              >
                <IconPerson className="h-5 w-5" />
                Candidat
              </button>
              <button
                type="button"
                onClick={() => setType("employeur")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold transition ${
                  type === "employeur"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-800"
                }`}
              >
                <IconBriefcase className="h-5 w-5" />
                Employeur
              </button>
            </div>

            <form className="mt-8 space-y-5" onSubmit={(e) => e.preventDefault()}>
              {type === "candidat" ? (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="nom" className="block text-sm font-medium text-slate-700">Nom</label>
                      <input id="nom" name="nom" type="text" placeholder="Nom" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="prenom" className="block text-sm font-medium text-slate-700">Prénom</label>
                      <input id="prenom" name="prenom" type="text" placeholder="Prénom" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="genre" className="block text-sm font-medium text-slate-700">Genre</label>
                    <select id="genre" name="genre" className={inputClass}>
                      {GENRE_OPTIONS.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="date-naissance" className="block text-sm font-medium text-slate-700">Date de naissance</label>
                    <input id="date-naissance" name="dateNaissance" type="date" className={inputClass} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="mail" className="block text-sm font-medium text-slate-700">Mail</label>
                      <input id="mail" name="mail" type="email" placeholder="Ex. johndoe@example.com" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="telephone" className="block text-sm font-medium text-slate-700">Téléphone</label>
                      <input id="telephone" name="telephone" type="tel" placeholder="+223 00 00 00 00" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="adresse" className="block text-sm font-medium text-slate-700">Adresse complète</label>
                    <input id="adresse" name="adresse" type="text" placeholder="Adresse, code postal..." className={inputClass} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="pays" className="block text-sm font-medium text-slate-700">Pays</label>
                      <select id="pays" name="pays" className={inputClass}>
                        <option value="">Sélectionnez un pays</option>
                        {PAYS_OPTIONS.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="ville" className="block text-sm font-medium text-slate-700">Ville / Région</label>
                      <input id="ville" name="ville" type="text" placeholder="Ville ou région" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="alertes" className="block text-sm font-medium text-slate-700">
                      Catégories d&apos;alerte <span className="text-slate-400">(facultatif)</span>
                    </label>
                    <input id="alertes" name="alertes" type="text" placeholder="Ex. Tech, Commerce, Finance" className={inputClass} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-slate-700">Mot de passe</label>
                      <input id="password" name="password" type="password" placeholder="••••••••" className={inputClass} />
                      <p className="mt-1 text-xs text-slate-500">Minimum 8 caractères</p>
                    </div>
                    <div>
                      <label htmlFor="password-confirm" className="block text-sm font-medium text-slate-700">Confirmer le mot de passe</label>
                      <input id="password-confirm" name="passwordConfirm" type="password" placeholder="••••••••" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="photo" className="block text-sm font-medium text-slate-700">
                      Photo de profil <span className="text-slate-400">(facultatif)</span>
                    </label>
                    <input id="photo" name="photo" type="file" accept="image/*" className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700`} />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label htmlFor="nom-entreprise" className="block text-sm font-medium text-slate-700">Nom de l&apos;entreprise</label>
                    <input id="nom-entreprise" name="nomEntreprise" type="text" placeholder="Raison sociale" className={inputClass} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="emp-telephone" className="block text-sm font-medium text-slate-700">Téléphone</label>
                      <input id="emp-telephone" name="telephone" type="tel" placeholder="+223 00 00 00 00" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="emp-mail" className="block text-sm font-medium text-slate-700">Mail</label>
                      <input id="emp-mail" name="mail" type="email" placeholder="contact@entreprise.com" className={inputClass} />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="emp-password" className="block text-sm font-medium text-slate-700">Mot de passe</label>
                      <input id="emp-password" name="password" type="password" placeholder="••••••••" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="emp-password-confirm" className="block text-sm font-medium text-slate-700">Confirmer le mot de passe</label>
                      <input id="emp-password-confirm" name="passwordConfirm" type="password" placeholder="••••••••" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="logo" className="block text-sm font-medium text-slate-700">Logo</label>
                    <input id="logo" name="logo" type="file" accept="image/*" className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700`} />
                  </div>
                  <div>
                    <label htmlFor="emp-adresse" className="block text-sm font-medium text-slate-700">Adresse complète</label>
                    <input id="emp-adresse" name="adresse" type="text" placeholder="Siège social, adresse..." className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="site-web" className="block text-sm font-medium text-slate-700">Site Web</label>
                    <input id="site-web" name="siteWeb" type="url" placeholder="https://www.example.com" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="taille" className="block text-sm font-medium text-slate-700">Taille de l&apos;entreprise</label>
                    <select id="taille" name="taille" className={inputClass}>
                      {TAILLE_ENTREPRISE.map((o) => (
                        <option key={o.value} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="a-propos" className="block text-sm font-medium text-slate-700">À propos</label>
                    <textarea id="a-propos" name="aPropos" rows={4} placeholder="Présentation de l'entreprise..." className={`${inputClass} resize-y min-h-[100px]`} />
                  </div>
                  <div>
                    <label htmlFor="linkedin" className="block text-sm font-medium text-slate-700">Page LinkedIn</label>
                    <input id="linkedin" name="linkedin" type="url" placeholder="https://linkedin.com/company/..." className={inputClass} />
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="emp-pays" className="block text-sm font-medium text-slate-700">Pays</label>
                      <select id="emp-pays" name="pays" className={inputClass}>
                        <option value="">Sélectionnez un pays</option>
                        {PAYS_OPTIONS.map((p) => (
                          <option key={p} value={p}>{p}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="emp-ville" className="block text-sm font-medium text-slate-700">Ville</label>
                      <input id="emp-ville" name="ville" type="text" placeholder="Ville" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="video" className="block text-sm font-medium text-slate-700">
                      Vidéo de présentation <span className="text-slate-400">(optionnel)</span>
                    </label>
                    <input id="video" name="video" type="file" accept="video/*" className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700`} />
                  </div>
                  <div>
                    <label htmlFor="rccm" className="block text-sm font-medium text-slate-700">Pièces justificatives RCCM</label>
                    <input id="rccm" name="rccm" type="file" accept=".pdf,image/*,.doc,.docx" multiple className={`${inputClass} file:mr-3 file:rounded-lg file:border-0 file:bg-brand-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-700`} />
                    <p className="mt-1 text-xs text-slate-500">PDF, images, doc...</p>
                  </div>
                </>
              )}

              <label className="flex items-start gap-2">
                <input type="checkbox" className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" required />
                <span className="text-sm text-slate-600">
                  J&apos;accepte les{" "}
                  <Link href="#" className="font-medium text-brand-600 hover:underline">conditions d&apos;utilisation</Link>
                  {" "}et la{" "}
                  <Link href="#" className="font-medium text-brand-600 hover:underline">politique de confidentialité</Link>
                </span>
              </label>
              <button
                type="submit"
                className="w-full rounded-xl bg-brand-500 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2"
              >
                S&apos;inscrire
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-600">
              Vous avez déjà un compte ?{" "}
              <Link href="/connexion" className="font-semibold text-brand-600 hover:text-brand-700 hover:underline">
                Se connecter
              </Link>
            </p>

            <div className="mt-6 flex items-center gap-4">
              <span className="h-px flex-1 bg-slate-200" />
              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">ou</span>
              <span className="h-px flex-1 bg-slate-200" />
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a href="#" className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200">
                <IconLinkedIn className="h-5 w-5 text-[#0A66C2]" />
                S&apos;inscrire avec LinkedIn
              </a>
              <a href="#" className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white py-3 px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-200">
                <IconGoogle className="h-5 w-5" />
                S&apos;inscrire avec Google
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
