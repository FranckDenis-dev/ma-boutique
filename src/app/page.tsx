import type { CSSProperties } from "react";

type ApplianceType =
  | "washing-machine"
  | "fridge"
  | "microwave"
  | "vacuum"
  | "toaster"
  | "iron";

const appliances: ApplianceType[] = [
  "washing-machine",
  "fridge",
  "microwave",
  "vacuum",
  "toaster",
  "iron",
];

const bottomAppliances: ApplianceType[] = [...appliances].reverse();

const applianceProducts = [
  {
    type: "washing-machine" as ApplianceType,
    name: "Lave-linge",
    description: "Lavage automatique pour le quotidien.",
    price: 180000,
    characteristics: ["Capacité 8 kg", "Essorage 1200 tr/min", "Classe énergétique A"],
    photo: "/Images.svg/washing-machine.jpg",
  },
  {
    type: "fridge" as ApplianceType,
    name: "Réfrigérateur",
    description: "Conservation fraîche et rangement pratique.",
    price: 250000,
    characteristics: ["Capacité 350 L", "Froid ventilé", "Congélateur intégré"],
    photo: "/Images.svg/fridge.jpg",
  },
  {
    type: "microwave" as ApplianceType,
    name: "Micro-ondes",
    description: "Réchauffage rapide des repas.",
    price: 45000,
    characteristics: ["Capacité 20 L", "Puissance 700 W", "Décongélation rapide"],
    photo: "/Images.svg/microwave.jpg",
  },
  {
    type: "vacuum" as ApplianceType,
    name: "Aspirateur",
    description: "Nettoyage facile des sols et surfaces.",
    price: 55000,
    characteristics: ["Sans fil", "Autonomie 40 min", "Filtration HEPA"],
    photo: "/Images.svg/vacuum.jpg",
  },
  {
    type: "toaster" as ApplianceType,
    name: "Grille-pain",
    description: "Pain grillé chaud en quelques minutes.",
    price: 18000,
    characteristics: ["2 tranches", "Réglage 7 niveaux", "Arrêt automatique"],
    photo: "/Images.svg/toaster.jpg",
  },
  {
    type: "iron" as ApplianceType,
    name: "Fer à repasser",
    description: "Repassage simple pour des vêtements nets.",
    price: 12000,
    characteristics: ["Puissance 2200 W", "Semelle céramique", "Jet vapeur"],
    photo: "/Images.svg/iron.jpg",
  },
];

function ApplianceIcon({ type }: { type: ApplianceType }) {
  let icon;

  switch (type) {
    case "washing-machine":
      icon = (
        <>
          <rect x="8" y="4" width="48" height="56" rx="4" />
          <path d="M8 17h48M17 10h8" />
          <circle cx="32" cy="38" r="13" />
          <path d="M24 38c2-5 6-7 10-7 4 0 7 2 9 5" />
        </>
      );
      break;
    case "fridge":
      icon = (
        <>
          <rect x="12" y="3" width="40" height="58" rx="4" />
          <path d="M12 25h40M20 10v8M20 32v8" />
        </>
      );
      break;
    case "microwave":
      icon = (
        <>
          <rect x="5" y="12" width="54" height="40" rx="4" />
          <rect x="11" y="18" width="34" height="28" rx="2" />
          <path d="M51 21h3M51 27h3M51 33h3M51 39h3" />
        </>
      );
      break;
    case "vacuum":
      icon = (
        <>
          <path d="M23 57h22M26 57l4-22h14l5 22M32 35l-5-16 8-8" />
          <path d="M42 35h8l7-8" />
          <circle cx="32" cy="47" r="4" />
        </>
      );
      break;
    case "toaster":
      icon = (
        <>
          <rect x="8" y="20" width="48" height="34" rx="8" />
          <path d="M19 20V13h26v7M21 29h22M52 30h4" />
          <path d="M16 54v5M48 54v5" />
        </>
      );
      break;
    case "iron":
      icon = (
        <>
          <path d="M10 45h42l-8-20H25l-15 20Z" />
          <path d="M25 25l6-13h14l5 13M16 45h36M20 37h24" />
        </>
      );
      break;
  }

  return (
    <svg
      className="h-9 w-9 shrink-0"
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}

export default function Home() {
  return (
    <main className="boutique-page min-h-screen bg-[#07152d] text-slate-100">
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

        .appliance-row {
          position: absolute;
          left: 0;
          right: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .appliance-row-top {
          top: 14%;
        }

        .appliance-row-bottom {
          bottom: 14%;
        }

        .appliance-track {
          display: flex;
          width: 200%;
          will-change: transform;
        }

        .appliance-track-ltr {
          animation: appliance-ltr 17s linear infinite;
        }

        .appliance-track-rtl {
          animation: appliance-rtl 23s linear infinite;
        }

        .appliance-group {
          display: flex;
          align-items: center;
          justify-content: space-around;
          width: 50%;
          flex-shrink: 0;
          white-space: nowrap;
          font-size: 1.75rem;
          line-height: 1;
        }

        @keyframes appliance-ltr {
          from {
            transform: translateX(-50%);
          }
          to {
            transform: translateX(0);
          }
        }

        @keyframes appliance-rtl {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .appliance-track-ltr,
          .appliance-track-rtl {
            animation: none;
          }
        }
      `}</style>

      <section className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-100">
          Bientôt en ligne
        </p>
        <h1 className="mt-4 flex items-center gap-4 text-5xl font-bold">
          <svg
            className="h-14 w-14 shrink-0 text-slate-100"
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
        <div className="mt-6 w-full">
          <div className="relative flex aspect-[2/1] items-center justify-center overflow-hidden rounded-2xl border border-emerald-500/30 bg-gray-700 text-center text-3xl font-bold text-slate-100 sm:text-4xl md:text-5xl">
            <div
              aria-hidden="true"
              className="appliance-row appliance-row-top"
            >
              <div className="appliance-track appliance-track-ltr">
                <div className="appliance-group">
                  {appliances.map((type) => (
                    <ApplianceIcon key={type} type={type} />
                  ))}
                </div>
                <div className="appliance-group">
                  {appliances.map((type) => (
                    <ApplianceIcon key={type} type={type} />
                  ))}
                </div>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="appliance-row appliance-row-bottom"
            >
              <div className="appliance-track appliance-track-rtl">
                <div className="appliance-group">
                  {bottomAppliances.map((type) => (
                    <ApplianceIcon key={type} type={type} />
                  ))}
                </div>
                <div className="appliance-group">
                  {bottomAppliances.map((type) => (
                    <ApplianceIcon key={type} type={type} />
                  ))}
                </div>
              </div>
            </div>
            <span className="sr-only">APMENAGEGROUP</span>
            <span
              aria-hidden="true"
              className="inline-flex items-center"
            >
              APMENAGEGR
              <svg
                className="mx-[0.03em] inline-block h-[0.82em] w-[0.82em] shrink-0 align-[-0.08em]"
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
              >
                <g fill="currentColor">
                  <rect x="27" y="1" width="10" height="14" rx="2" />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(45 32 32)"
                  />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(90 32 32)"
                  />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(135 32 32)"
                  />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(180 32 32)"
                  />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(225 32 32)"
                  />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(270 32 32)"
                  />
                  <rect
                    x="27"
                    y="1"
                    width="10"
                    height="14"
                    rx="2"
                    transform="rotate(315 32 32)"
                  />
                  <circle cx="32" cy="32" r="22" />
                </g>
                <circle cx="32" cy="32" r="8" fill="#93c5fd" />
              </svg>
              UP
            </span>
          </div>
        </div>
        <p className="mt-6 text-center text-lg text-slate-100">
          Vos appareils électroménagers de qualité, à des prix favorables, pour
          vous faciliter la vie au quotidien.
        </p>
        <section
          className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-label="Appareils électroménagers courants"
        >
          {applianceProducts.map((product) => (
            <article
              key={product.type}
              className="flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-emerald-500/30 bg-gray-700"
            >
              <img
                src={product.photo}
                alt={product.name}
                loading="lazy"
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h2 className="text-xl font-semibold text-slate-100">
                  {product.name}
                </h2>
                <p className="mt-2 text-xs text-slate-100">
                  {product.description}
                </p>
                <ul className="mt-3 space-y-1 text-xs text-slate-100">
                  {product.characteristics.map((characteristic) => (
                    <li key={characteristic}>• {characteristic}</li>
                  ))}
                </ul>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <p className="text-sm font-semibold text-slate-100">
                    {product.price.toLocaleString("fr-FR")} FCFA
                  </p>
                  <button
                    type="button"
                    aria-label={`Ajouter ${product.name} au cadi`}
                    className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-sky-200"
                  >
                    <svg
                      className="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="20" r="1" />
                      <circle cx="19" cy="20" r="1" />
                      <path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6" />
                    </svg>
                    Ajouter au cadi
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
        <p className="mt-6 text-lg text-slate-100">
          Commandez vos produits préférés et payez par Mobile Money, en quelques clics.
        </p>
        <section className="mt-16" aria-labelledby="pourquoi-nous-choisir">
          <h2
            id="pourquoi-nous-choisir"
            className="text-3xl font-bold text-slate-100"
          >
            Pourquoi commander chez nous
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <article className="rounded-2xl border border-emerald-500/30 bg-gray-700 p-6">
              <h3 className="text-xl font-semibold text-slate-100">
                Livraison rapide
              </h3>
              <p className="mt-3 text-slate-100">
                Recevez vos commandes rapidement et sans complication.
              </p>
            </article>

            <article className="rounded-2xl border border-emerald-500/30 bg-gray-700 p-6">
              <h3 className="text-xl font-semibold text-slate-100">
                Paiement Mobile Money
              </h3>
              <p className="mt-3 text-slate-100">
                Payez facilement avec votre service Mobile Money préféré.
              </p>
            </article>

            <article className="rounded-2xl border border-emerald-500/30 bg-gray-700 p-6">
              <h3 className="text-xl font-semibold text-slate-100">
                Service client sur WhatsApp
              </h3>
              <p className="mt-3 text-slate-100">
                Contactez-nous directement sur WhatsApp pour toute question.
              </p>
            </article>
          </div>
        </section>

        <div className="mt-16 flex justify-center">
          <a
            href="https://wa.me/237653456034"
            className="inline-block rounded-full bg-emerald-500 px-6 py-3 font-semibold text-slate-900 hover:bg-emerald-400"
          >
            Nous écrire sur WhatsApp
          </a>
        </div>
        <p className="mt-6 text-sm text-slate-100">
          Créé par Franck Denis pendant le bootcamp Unitechs
        </p>
      </section>
    </main>
  );
}