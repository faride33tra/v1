import { createFileRoute, Link } from "@tanstack/react-router";
import { Plane, ShieldCheck, BookOpen, Hotel } from "lucide-react";
import hero from "../assets/hero-mecque.jpg";
import medine from "../assets/medine.jpg";
import pelerins from "../assets/pelerins.jpg";
import presentationVideo from "../assets/presentation.mp4";
import accueilImage from "../assets/accueil1-optimized.jpg";

const SITE_URL = "https://soudou-baaba.com.bf";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Soudou Baaba à Bobo-Dioulasso — Agence de voyage Hajj & Omra" },
      {
        name: "description",
        content:
          "À Bobo-Dioulasso, Soudou Baaba organise des pèlerinages Hajj et Omra à La Mecque et Médine : vols, hôtels, visas et encadrement religieux.",
      },
      {
        name: "keywords",
        content:
          "Agence Soudou Baaba, Hajj Burkina Faso, Omra Burkina Faso, voyage à La Mecque, agence de pèlerinage, billetterie Burkina Faso",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Soudou Baaba à Bobo-Dioulasso — Voyages de pèlerinage" },
      {
        property: "og:description",
        content:
          "Depuis Bobo-Dioulasso, Soudou Baaba organise le Hajj et la Omra à La Mecque.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "twitter:title", content: "Soudou Baaba à Bobo-Dioulasso — Hajj & Omra" },
      {
        property: "twitter:description",
        content: "À Bobo-Dioulasso, préparez votre Hajj ou votre Omra avec Soudou Baaba.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }, { rel: "preload", href: hero, as: "image" }],
  }),
  component: Accueil,
});

const services = [
  {
    icon: Plane,
    title: "Vols & transferts",
    text: "Billetterie négociée, vols directs ou avec escale, transferts Jeddah — La Mecque — Médine.",
  },
  {
    icon: Hotel,
    title: "Hébergement proche du Haram",
    text: "Hôtels sélectionnés à quelques minutes de Masjid al-Haram et de la mosquée du Prophète.",
  },
  {
    icon: BookOpen,
    title: "Encadrement religieux",
    text: "Guides francophones et arabophones pour les rites du Hajj et de la Omra, séances de préparation.",
  },
  {
    icon: ShieldCheck,
    title: "Visa & formalités",
    text: "Constitution du dossier, visa de pèlerinage, assurance voyage et assistance sur place 24h/24.",
  },
];

function Accueil() {
  return (
    <>
      <section className="relative">
        <img
          src={hero}
          alt="La Kaaba et la Grande Mosquée de La Mecque au crépuscule, entourée de pèlerins"
          width={1920}
          height={1088}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="h-[78vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-6xl px-6">
            <p className="eyebrow">Hajj · Omra · Voyages spirituels</p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-primary-foreground md:text-6xl">
              Votre pèlerinage à La Mecque, organisé avec rigueur et sérénité
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-primary-foreground/85">
              Soudou Baaba accompagne les pèlerins de la première démarche administrative jusqu&apos;au
              retour : vols, hébergement proche du Haram, encadrement religieux et assistance
              permanente.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/tarifs" className="btn-gold">
                Voir nos formules
              </Link>
              <Link to="/contact" className="btn-outline">
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
            <video
              controls
              preload="metadata"
              playsInline
              className="h-full w-full object-cover"
              poster={accueilImage}
              aria-label="Vidéo de présentation de Soudou Baaba"
            >
              <source src={presentationVideo} type="video/mp4" />
            </video>
          </div>
          <div className="rounded-3xl border border-border bg-ivory p-8">
            <p className="eyebrow">Présentation de l’agence</p>
            <h2 className="mt-3 font-display text-3xl text-primary md:text-4xl">
              Un accompagnement humain, sérieux et rassurant
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Nous mettons à votre disposition une organisation claire, des conseils pratiques et un
              encadrement de qualité pour vivre votre pèlerinage avec paix et confiance.
            </p>
            <img
              src={accueilImage}
              alt="Visuel de présentation de l’agence Soudou Baaba"
              width={1536}
              height={1024}
              loading="lazy"
              className="mt-6 h-48 w-full rounded-2xl object-cover"
            />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Chaque voyage est planifié avec attention, pour que vous puissiez vous concentrer sur
              l’essentiel.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <p className="eyebrow">Nos prestations</p>
        <h2 className="mt-3 font-display text-3xl text-primary rule-gold md:text-4xl">
          Un pèlerinage encadré de bout en bout
        </h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article key={s.title} className="border-t border-gold-soft pt-6">
              <s.icon className="text-gold" size={26} strokeWidth={1.4} />
              <h3 className="mt-4 text-lg text-primary">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
          <img
            src={medine}
            alt="Mosquée du Prophète à Médine avec son dôme vert au lever du soleil"
            width={1280}
            height={864}
            loading="lazy"
            className="w-full object-cover"
          />
          <div>
            <p className="eyebrow">La Mecque &amp; Médine</p>
            <h2 className="mt-3 font-display text-3xl text-primary md:text-4xl">
              Deux villes saintes, un même accompagnement
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Le pèlerinage ne se limite pas au Tawaf autour de la Kaaba. Nos programmes incluent la
              visite (ziyara) de Médine, de la mosquée du Prophète, du cimetière de Baqi&apos; et des
              lieux historiques comme le mont Uhud, dans un cadre organisé et respectueux.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-primary">
              <li>— Groupes limités pour un suivi personnalisé</li>
              <li>— Programmes Hajj, Omra Ramadan et Omra hors saison</li>
              <li>— Accompagnateurs présents à chaque étape des rites</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="eyebrow">Pourquoi Soudou Baaba</p>
            <h2 className="mt-3 font-display text-3xl text-primary md:text-4xl">
              La confiance de centaines de pèlerins
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Notre agence est née d&apos;une conviction simple : un voyage de pèlerinage mérite une
              organisation irréprochable. Transparence des prix, logistique vérifiée sur place et
              disponibilité constante de nos équipes.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6">
              {[
                ["+800", "Pèlerins accompagnés"],
                ["12 ans", "D'expérience"],
                ["24h/24", "Assistance sur place"],
              ].map(([k, v]) => (
                <div key={v}>
                  <p className="font-display text-3xl text-gold">{k}</p>
                  <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{v}</p>
                </div>
              ))}
            </div>
            <Link to="/a-propos" className="btn-outline mt-9">
              En savoir plus
            </Link>
          </div>
          <img
            src={pelerins}
            alt="Pèlerins en ihram blanc marchant dans les galeries de marbre de la Grande Mosquée"
            width={1280}
            height={864}
            loading="lazy"
            className="w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-primary">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="font-display text-3xl text-primary-foreground md:text-4xl">
            Prêt à préparer votre Hajj ou votre Omra ?
          </h2>
          <p className="mt-4 text-sm text-primary-foreground/80">
            Contactez nos conseillers pour recevoir le programme détaillé et les disponibilités de la
            prochaine saison.
          </p>
          <Link to="/contact" className="btn-gold mt-8">
            Demander un devis
          </Link>
        </div>
      </section>
    </>
  );
}
