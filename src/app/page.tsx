import type { CSSProperties } from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-blue-400 text-slate-950">
      <div className="snowfall" aria-hidden="true">
        {Array.from({ length: 40 }, (_, index) => {
          const size = 10 + (index % 15);
          const duration = 18 - (size - 10) * 0.55;

          return (
            <span
              key={index}
              className="snowflake"
              style={
                {
                  left: `${(index * 37) % 100}%`,
                  animationDuration: `${duration}s`,
                  animationDelay: `-${(index / 40) * duration}s`,
                  fontSize: `${size}px`,
                  "--flake-sway": `${20 + (index % 9) * 7}px`,
                  "--flake-drift": `${-35 + (index % 11) * 7}px`,
                } as CSSProperties
              }
            >
              ❄
            </span>
          );
        })}
      </div>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
          Bientôt en ligne
        </p>
        <div className="mt-4 flex items-center gap-4">
          <svg
            className="h-14 w-14 shrink-0 text-teal-700"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="logo-orbit"
              cx="24"
              cy="24"
              r="20"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="3 4"
            />
            <path
              d="M12 14h24v15H12z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M19 35h10M24 29v6"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="m20 19-4 3 4 3M28 19l4 3-4 3M26 17l-4 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="24" cy="24" r="2" fill="currentColor" />
          </svg>
          <h1
            className="text-5xl font-bold"
          >
            AllPrograms 
          </h1>
        </div>
        <p className="mt-6 text-lg text-slate-600">
          Resolution de tous vos problemes dans le domaine du digital.
        </p>
        <section className="mt-16" aria-labelledby="nos-services">
          <h2
            id="nos-services"
            className="text-3xl font-bold text-teal-700"
          >
            Nos services
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Création d&apos;applications
              </h3>
              <p className="mt-3 text-slate-600">
                Nous créons des applications adaptées à vos besoins pour faciliter
                votre activité au quotidien.
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Développement de sites web
              </h3>
              <p className="mt-3 text-slate-600">
                Nous concevons des sites modernes, rapides et faciles à utiliser
                sur tous les appareils.
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Design et infographie
              </h3>
              <p className="mt-3 text-slate-600">
                Nous réalisons des visuels attractifs pour renforcer l&apos;image
                de votre marque.
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Formations
              </h3>
              <p className="mt-3 text-slate-600">
                Nous proposons des formations pratiques pour vous aider à
                maîtriser les outils numériques.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-16" aria-labelledby="pourquoi-nous-choisir">
          <h2
            id="pourquoi-nous-choisir"
            className="text-3xl font-bold text-teal-700"
          >
            Pourquoi travailler avec nous ?
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Services professionels et de qualité !
              </h3>
              <p className="mt-3 text-slate-600">
                Nous vous assurons la fiabilité et l&apos;efficacité de nos solutions digitales !
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Services livré dans les plus brefs délai !
              </h3>
              <p className="mt-3 text-slate-600">
                Nous travaillons selons vos exigences et faisons de vos preoccupations notre priorité.
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Service client sur WhatsApp
              </h3>
              <p className="mt-3 text-slate-600">
                Nous sommes toujours disponible pour vous meme après livraison de nos services.
              </p>
            </article>
          </div>
        </section>

        <a
          href="https://wa.me/237653456034"
          className="mt-10 inline-block rounded-full bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-500"
        >
          Contactez nous via WhatsApp
        </a>

        <p className="mt-16 text-sm text-slate-500">
          Créé par Franck Denisson pendant le bootcamp Unitechs
        </p>
      </section>
    </main>
  );
}