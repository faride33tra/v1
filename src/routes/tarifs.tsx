import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import accueilImage from "../assets/accueil1-optimized.jpg";

const SITE_URL = "https://soudou-baaba.com.bf";

export const Route = createFileRoute("/tarifs")({
  head: () => ({
    meta: [
      { title: "Tarifs Hajj et Omra à Bobo-Dioulasso | Soudou Baaba" },
      {
        name: "description",
        content:
          "L’agence Soudou Baaba à Bobo-Dioulasso présente ses formules Hajj et Omra pour La Mecque : prix, vols, hôtels, visa et encadrement.",
      },
      {
        name: "keywords",
        content: "tarifs Hajj Burkina Faso, tarifs Omra Burkina Faso, formule pèlerinage, prix Hajj Omra",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Tarifs Hajj & Omra — Soudou Baaba à Bobo-Dioulasso" },
      {
        property: "og:description",
        content: "Consultez les tarifs et formules de pèlerinage de Soudou Baaba à Bobo-Dioulasso.",
      },
      { property: "og:url", content: `${SITE_URL}/tarifs` },
      { property: "twitter:title", content: "Tarifs Hajj & Omra à Bobo-Dioulasso — Soudou Baaba" },
      {
        property: "twitter:description",
        content: "Consultez les formules Hajj et Omra de l’agence Soudou Baaba à Bobo-Dioulasso.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/tarifs` }],
  }),
  component: Tarifs,
});

const formules = [
  {
    name: "Oumra",
    price: "1.600.000f",
    duration: "10 jours · La Mecque & Médine",
    features: [
      "Vol aller-retour + transferts",
      "Hôtel 3★ à 800 m du Haram",
      "Visa Omra et assurance",
      "Guide francophone en groupe",
    ],
  },

  {
    name: "Hajj (Prix Provisoire)",
    price: "3.285.000f",
    duration: "21 jours · Saison du Hajj",
    features: [
      "Vol direct classe confort",
      "Encadrement religieux dédié",
      "Hôtel 3★ à 800 m du Haram",
      "Sacrifice (hadiya) organisé",
      "Accompagnement complet des rites",
    ],
  },
];

function Tarifs() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${accueilImage})` }}
        />

        <div className="relative">
          <header className="border-b border-border bg-transparent">
            <div className="mx-auto max-w-6xl px-6 py-16">
              <p className="eyebrow">Nos formules</p>
              <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">
                Tarifs Hajj &amp; Omra
              </h1>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-black">
                Des prix tout compris, détaillés et sans frais cachés. Les tarifs indiquent un prix par
                personne en chambre partagée et varient selon la saison et la disponibilité des hôtels.
              </p>
            </div>
          </header>

          <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {formules.map((f) => (
            <article
              key={f.name}
              className={`flex flex-col border p-8 ${
                f.featured ? "border-gold bg-card" : "border-border"
              }`}
            >
              {f.featured && <p className="eyebrow mb-3">Le plus demandé</p>}
              <h2 className="font-display text-2xl text-black">{f.name}</h2>
              <p className="mt-1 text-xs uppercase tracking-widest text-black">
                {f.duration}
              </p>
              <p className="mt-6 font-display text-4xl text-gold">{f.price}</p>
              <ul className="mt-6 flex-1 space-y-3 text-sm text-black">
                {f.features.map((x) => (
                  <li key={x} className="flex gap-3">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                    <span>{x}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-outline mt-8">
                Demander ce programme
              </Link>
            </article>
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-black">
          Facilités de paiement possibles en plusieurs versements. Un acompte confirme la réservation
          et les places du Hajj sont attribuées dans la limite des quotas officiels.
        </p>
      </section>
    </div>
  </section>
</>
  );
}
