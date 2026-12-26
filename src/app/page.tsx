import type { CSSProperties } from "react";

export default function Home() {
  return (
    <main className="boutique-page min-h-screen bg-blue-500 text-slate-900">
      <div className="snowfall" aria-hidden="true">
        {Array.from({ length: 40 }, (_, index) => {
          const seed = (index * 37 + 11) % 97;
          const size = 10 + (seed % 15);
          const duration =
            18 - (size - 10) * 0.55 + ((seed * 13) % 7) * 0.12;
          const direction = seed % 2 === 0 ? 1 : -1;

          return (
            <span
              key={index}
              className="snowflake"
              style={
                {
                  left: `${(seed * 29) % 100}%`,
                  animationDuration: `${duration}s`,
                  animationDelay: `-${(seed / 97) * duration}s`,
                  fontSize: `${size}px`,
                  opacity: `${0.55 + (seed % 5) * 0.08}`,
                  "--flake-sway": `${20 + (seed % 9) * 7}px`,
                  "--flake-drift": `${-35 + (seed % 11) * 7}px`,
                  "--flake-half-spin": `${direction * 180}deg`,
                  "--flake-spin": `${direction * 360}deg`,
                } as CSSProperties
              }
            >
              ❄
            </span>
          );
        })}
      </div>

      <style>{`
        @font-face {
          font-family: "Bricolage Grotesque";
          src: url("/fonts/bricolage-grotesque.woff2") format("woff2");
          font-style: normal;
          font-weight: 200 800;
          font-display: swap;
        }

        @font-face {
          font-family: "Instrument Sans";
          src: url("/fonts/instrument-sans.woff2") format("woff2");
          font-style: normal;
          font-weight: 400 700;
          font-display: swap;
        }

        .boutique-page {
          font-family: "Instrument Sans", sans-serif;
        }

        .boutique-page h1,
        .boutique-page h2,
        .boutique-page h3 {
          font-family: "Bricolage Grotesque", sans-serif;
          letter-spacing: -0.02em;
          text-wrap: balance;
        }

        .snowfall {
          position: fixed;
          inset: 0;
          z-index: 50;
          overflow: hidden;
          pointer-events: none;
        }

        .snowflake {
          position: absolute;
          top: -10%;
          color: rgba(255, 255, 255, 0.9);
          text-shadow: 0 0 6px rgba(0, 69, 63, 0.466);
          animation-name: snowfall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        @keyframes snowfall {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }

          50% {
            transform: translate3d(var(--flake-sway), 55vh, 0)
              rotate(var(--flake-half-spin));
          }

          100% {
            transform: translate3d(var(--flake-drift), 115vh, 0)
              rotate(var(--flake-spin));
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .snowflake {
            animation: none;
            display: none;
          }
        }
      `}</style>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-900">
          Bientôt en ligne
        </p>
        <h1 className="mt-4 flex items-center gap-4 text-5xl font-bold">
          <svg
            className="h-14 w-14 shrink-0 text-slate-900"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M10 24h44L49 15H15l-5 9Z"
              fill="currentColor"
              stroke="currentColor"
              strokeLinejoin="round"
            />
            <path
              d="M13 24v6a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0v-6"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 35v14h32V35M24 49V39h16v10"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M26 15l-3-5M38 15l3-5"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <span>Denis Boutique</span>
        </h1>
        <p className="mt-6 text-lg text-slate-900">
          Commandez vos produits préférés et payez par Mobile Money, en quelques clics.
        </p>
        <a
          href="https://wa.me/237653456034"
          className="mt-10 inline-block rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-900 hover:bg-emerald-400"
        >
          Nous écrire sur WhatsApp
        </a>

        <section className="mt-16" aria-labelledby="pourquoi-nous-choisir">
          <h2
            id="pourquoi-nous-choisir"
            className="text-3xl font-bold text-slate-900"
          >
            Pourquoi commander chez nous
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <article className="rounded-2xl border border-emerald-500/30 bg-blue-300 p-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Livraison rapide
              </h3>
              <p className="mt-3 text-slate-900">
                Recevez vos commandes rapidement et sans complication.
              </p>
            </article>

            <article className="rounded-2xl border border-emerald-500/30 bg-blue-300 p-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Paiement Mobile Money
              </h3>
              <p className="mt-3 text-slate-900">
                Payez facilement avec votre service Mobile Money préféré.
              </p>
            </article>

            <article className="rounded-2xl border border-emerald-500/30 bg-blue-300 p-6">
              <h3 className="text-xl font-semibold text-slate-900">
                Service client sur WhatsApp
              </h3>
              <p className="mt-3 text-slate-900">
                Contactez-nous directement sur WhatsApp pour toute question.
              </p>
            </article>
          </div>
        </section>

        <p className="mt-16 text-sm text-slate-900">
          Créé par Franck Denis pendant le bootcamp Unitechs
        </p>
      </section>
    </main>
  );
}