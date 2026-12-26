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
            <path
              d="M10 16h28l-2 24H12L10 16Z"
              fill="currentColor"
              fillOpacity=".18"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M18 20v-5a6 6 0 0 1 12 0v5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="24" cy="29" r="5" fill="currentColor" />
          </svg>
          <h1
            className="text-5xl font-bold"
          >
            Denis Boutique
          </h1>
        </div>
        <p className="mt-6 text-lg text-slate-600">
          Commandez vos produits préférés et payez par Mobile Money, en quelques clics.
        </p>
        <a
          href="https://wa.me/237653456034"
          className="mt-10 inline-block rounded-full bg-teal-600 px-6 py-3 font-semibold text-white hover:bg-teal-500"
        >
          Nous écrire sur WhatsApp
        </a>

        <section className="mt-16" aria-labelledby="pourquoi-nous-choisir">
          <h2
            id="pourquoi-nous-choisir"
            className="text-3xl font-bold text-teal-700"
          >
            Pourquoi commander chez nous
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Livraison rapide
              </h3>
              <p className="mt-3 text-slate-600">
                Recevez vos commandes rapidement, partout où vous êtes.
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Paiement Mobile Money
              </h3>
              <p className="mt-3 text-slate-600">
                Payez facilement et en toute sécurité avec Mobile Money.
              </p>
            </article>

            <article className="rounded-2xl border border-teal-200 bg-teal-50 p-6">
              <h3 className="text-xl font-semibold text-teal-700">
                Service client sur WhatsApp
              </h3>
              <p className="mt-3 text-slate-600">
                Notre équipe vous répond directement sur WhatsApp.
              </p>
            </article>
          </div>
        </section>

        <p className="mt-16 text-sm text-slate-500">
          Créé par Franck Denisson pendant le bootcamp Unitechs
        </p>
      </section>
    </main>
  );
}