import { createFileRoute, Link } from "@tanstack/react-router";
import pelerins from "../assets/pelerins.jpg";
import logoAsb from "../assets/logo.jpeg";
import dir1 from "../assets/dir1.jpeg";
import dir2 from "../assets/dir2.jpeg";
import dir3 from "../assets/dir3-optimized.jpg";

const SITE_URL = "https://soudou-baaba.com.bf";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos de Soudou Baaba à Bobo-Dioulasso — Agence de pèlerinage" },
      {
        name: "description",
        content:
          "Découvrez Soudou Baaba, agence de pèlerinage à Bobo-Dioulasso, Place de la femme : son équipe, ses valeurs et son organisation du Hajj et de la Omra.",
      },
      {
        name: "keywords",
        content: "Soudou Baaba, agence de pèlerinage, Hajj Burkina Faso, Omra Burkina Faso, voyage à La Mecque",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "À propos de Soudou Baaba — Bobo-Dioulasso" },
      {
        property: "og:description",
        content: "Découvrez l’agence Soudou Baaba, située Place de la femme à Bobo-Dioulasso.",
      },
      { property: "og:url", content: `${SITE_URL}/a-propos` },
      { property: "twitter:title", content: "Soudou Baaba à Bobo-Dioulasso — À propos" },
      {
        property: "twitter:description",
        content: "Découvrez l’histoire, les valeurs et l’équipe de Soudou Baaba à Bobo-Dioulasso.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/a-propos` }],
  }),
  component: APropos,
});

const valeurs = [
  {
    title: "Transparence",
    text: "Chaque formule est détaillée ligne par ligne : vol, hôtel, distance au Haram, repas, transferts. Aucun frais caché.",
  },
  {
    title: "Rigueur logistique",
    text: "Nos partenaires hôteliers et transporteurs sont visités et évalués avant chaque saison de pèlerinage.",
  },
  {
    title: "Accompagnement spirituel",
    text: "Des guides qualifiés expliquent les rites du Hajj et de la Omra avant le départ et sur place.",
  },
];

const direction = [
  {
    src: dir1,
    alt: "Membre de la direction de l’agence Soudou Baaba",
  },
  {
    src: dir2,
    alt: "Membre de la direction de l’agence Soudou Baaba",
  },
  {
    src: dir3,
    alt: "Membre de la direction de l’agence Soudou Baaba",
  },
] as const;

function APropos() {
  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-16 md:flex-row md:items-center">
          <img
            src={logoAsb}
            alt="Logo de l'Agence Soudou Baaba (ASB), spécialiste du Hajj et de la Omra"
            width={160}
            height={160}
            className="h-32 w-32 object-contain md:h-40 md:w-40"
          />
          <div>
            <p className="eyebrow">Notre agence</p>
            <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">
              Soudou Baaba, au service des pèlerins
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Agence de voyage située Place de la femme à Bobo-Dioulasso (Burkina Faso).
            </p>
          </div>
        </div>
      </header>


      <section className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl text-primary">Notre histoire</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Soudou Baaba est née de l&apos;expérience de voyageurs et d&apos;organisateurs qui ont
            constaté combien un pèlerinage mal préparé peut peser sur la sérénité du fidèle. Depuis
            plus de dix ans, nous consacrons notre métier à un seul objectif : permettre à chaque
            pèlerin de se concentrer sur son adoration, pendant que nous prenons en charge la
            logistique.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            De la constitution du dossier de visa à l&apos;accueil à l&apos;aéroport de Jeddah, en
            passant par le choix des hôtels proches de Masjid al-Haram, nos équipes suivent chaque
            groupe personnellement. Nous travaillons également avec des imams et guides francophones
            afin que les rites — ihram, tawaf, sa&apos;i, station d&apos;Arafat — soient accomplis
            dans les meilleures conditions.
          </p>
          <Link to="/contact" className="btn-primary mt-8">
            Parler à un conseiller
          </Link>
        </div>
        <img
          src={pelerins}
          alt="Pèlerins accompagnés dans les galeries de la Grande Mosquée de La Mecque"
          width={1280}
          height={864}
          loading="lazy"
          className="w-full object-cover"
        />
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="font-display text-3xl text-primary rule-gold">Nos valeurs</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {valeurs.map((v) => (
              <article key={v.title} className="border-t border-gold-soft pt-6">
                <h3 className="text-lg text-primary">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl text-primary rule-gold">Notre direction</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {direction.map((member) => (
            <figure key={member.src}>
              <img
                src={member.src}
                alt={member.alt}
                width={member.src === dir3 ? 842 : 880}
                height={member.src === dir3 ? 1445 : 1490}
                loading="lazy"
                className="h-80 w-full object-cover"
              />
            </figure>
          ))}
        </div>
      </section>
    </>

  );
}
