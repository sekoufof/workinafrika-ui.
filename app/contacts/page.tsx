import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function IconPin(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
      <path d="M12 12.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z" />
    </svg>
  );
}

function IconPhone(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconMail(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 7h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconCheck(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export default function ContactsPage() {
  return (
    <main>
      <Navbar />
      <section className="relative py-12 sm:py-16 md:py-20">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(46,91,255,.08),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(15,23,42,.05),transparent_60%)]" />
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
            Contact
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600 md:text-lg">
            Une question ? Notre équipe est à votre écoute.
          </p>

          {/* Three columns: Adresse, Téléphone, Mail */}
          <div className="mt-12 grid grid-cols-1 gap-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-[#2347A3]">
                <IconPin className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-800">Adresse</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Bamako, Mali
                <br />
                Hamdallaye Zone Aci 2000, près de la CANAM
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-[#2347A3]">
                <IconPhone className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-800">Téléphone</h2>
              <a href="tel:+22300000000" className="mt-2 text-sm text-slate-600 hover:text-blue-600 hover:underline">
                +223 00 00 00 00
              </a>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-[#2347A3]">
                <IconMail className="h-7 w-7" />
              </div>
              <h2 className="mt-4 text-lg font-bold text-slate-800">Mail</h2>
              <a href="mailto:support@workinafrika.com" className="mt-2 text-sm text-slate-600 hover:text-blue-600 hover:underline">
                support@workinafrika.com
              </a>
            </div>
          </div>

          {/* Two columns: Info cards (left) + Form (right) */}
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
            {/* Left: À propos, Support, Pourquoi nous contacter */}
            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-800">À propos de WorkInAfrika</h2>
                <p className="mt-4 text-slate-600">
                  WorkInAfrika est un réseau social professionnel dédié à toute personne en quête d&apos;une opportunité et à tout recruteur souhaitant trouver les meilleurs talents en Afrique francophone.
                </p>
                <p className="mt-3 text-slate-600">
                  <strong className="text-slate-800">Innovation</strong> et <strong className="text-slate-800">Excellence</strong> sont au cœur de notre vision.
                </p>
                <p className="mt-3 text-slate-600">
                  <strong className="text-slate-800">Engagement</strong>, <strong className="text-slate-800">Respect</strong> et <strong className="text-slate-800">Écoute</strong> guident notre manière d&apos;accompagner candidats et entreprises.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-800">Support & assistance</h2>
                <p className="mt-4 text-slate-600">
                  Notre équipe est disponible pour vous accompagner sur vos besoins en recrutement, recherche d&apos;opportunités ou partenariats.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a href="mailto:support@workinafrika.com" className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600">
                    <IconMail className="h-5 w-5 flex-shrink-0" />
                    support@workinafrika.com
                  </a>
                  <a href="tel:+22300000000" className="inline-flex items-center gap-2 text-slate-600 hover:text-blue-600">
                    <IconPhone className="h-5 w-5 flex-shrink-0" />
                    +223 00 00 00 00
                  </a>
                </div>
                <p className="mt-4 text-sm text-slate-600">
                  Temps de réponse moyen : <strong className="text-slate-800">24 à 48h ouvrées.</strong>
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-slate-800">Pourquoi nous contacter ?</h2>
                <ul className="mt-4 space-y-3">
                  {[
                    "Besoin d'aide pour créer ou publier votre CV",
                    "Mettre en avant votre entreprise et vos offres d'emploi",
                    "Demande de partenariat ou collaboration institutionnelle",
                    "Retour / suggestion pour améliorer WorkInAfrika",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                        <IconCheck className="h-3 w-3" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Contact form */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
              <h2 className="text-xl font-bold text-slate-800">Laissez-nous un message</h2>
              <p className="mt-3 text-slate-600">
                Remplissez le formulaire ci-dessous, notre équipe vous répondra dans les meilleurs délais.
              </p>
              <p className="mt-2 text-slate-600">
                Une question, un partenariat ou un besoin spécifique ? 💡 Remplissez le formulaire, nous vous répondrons rapidement.
              </p>

              <form className="mt-6 space-y-4" action="#" method="post">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                      Nom Complet
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="Nom Complet*"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                      Adresse Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="Adresse Email*"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
                    Sujet
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Sujet *"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-50/80 px-4 py-3 text-slate-800 placeholder:text-slate-400 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Saisissez votre message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#2E5BFF] px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-[#1F4FE0]"
                >
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
