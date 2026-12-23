import { createFileRoute } from "@tanstack/react-router";
import videoSource from "../assets/video.mp4";
import ph1 from "../assets/ph1.jpeg";
import ph2 from "../assets/ph2.jpeg";
import ph3 from "../assets/ph3.jpeg";
import ph4 from "../assets/ph4.jpeg";
import ph5 from "../assets/ph5.jpeg";
import ph6 from "../assets/ph6.jpeg";
import ph7 from "../assets/ph7.jpeg";
import ph8 from "../assets/ph8.jpeg";

const SITE_URL = "https://soudou-baaba.com.bf";

export const Route = createFileRoute("/actualites")({
  head: () => ({
    meta: [
      { title: "Galerie — Soudou Baaba à Bobo-Dioulasso" },
      {
        name: "description",
        content:
          "Découvrez la galerie de l’agence Soudou Baaba à Bobo-Dioulasso : photos et vidéos de voyage et de pèlerinage.",
      },
      {
        name: "keywords",
        content: "galerie Soudou Baaba, photos Hajj Omra, vidéos pèlerinage, voyage à La Mecque",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Galerie de Soudou Baaba — Bobo-Dioulasso" },
      {
        property: "og:description",
        content: "Photos et vidéos de l’agence Soudou Baaba à Bobo-Dioulasso et de ses voyages.",
      },
      { property: "og:url", content: `${SITE_URL}/actualites` },
      { property: "og:type", content: "article" },
      { property: "twitter:title", content: "Galerie — Soudou Baaba à Bobo-Dioulasso" },
      {
        property: "twitter:description",
        content: "Découvrez les images et vidéos de l’agence Soudou Baaba à Bobo-Dioulasso.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/actualites` }],
  }),
  component: Galerie,
});

const galleryItems = [
  {
    type: "video" as const,
    src: videoSource,
    title: "Vidéo de présentation",
  },
  { type: "image" as const, src: ph1, title: "Photo de la galerie 1", width: 842, height: 947 },
  { type: "image" as const, src: ph2, title: "Photo de la galerie 2", width: 1280, height: 576 },
  { type: "image" as const, src: ph3, title: "Photo de la galerie 3", width: 563, height: 773 },
  { type: "image" as const, src: ph4, title: "Photo de la galerie 4", width: 450, height: 538 },
  { type: "image" as const, src: ph5, title: "Photo de la galerie 5", width: 1000, height: 450 },
  { type: "image" as const, src: ph6, title: "Photo de la galerie 6", width: 563, height: 802 },
  { type: "image" as const, src: ph7, title: "Photo de la galerie 7", width: 563, height: 502 },
  { type: "image" as const, src: ph8, title: "Photo de la galerie 8", width: 1000, height: 450 },
];

function Galerie() {
  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="eyebrow">Galerie</p>
          <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">
            Galerie de l’agence
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Découvrez quelques moments forts de notre accompagnement, de nos voyages et du pèlerinage
            à travers une sélection de vidéos et de photos.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {galleryItems.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-3xl border border-border bg-card shadow-sm">
              {item.type === "video" ? (
                <video controls preload="metadata" playsInline className="h-64 w-full object-cover">
                  <source src={item.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  src={item.src}
                  alt={item.title}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  className="h-64 w-full object-cover"
                />
              )}
              <div className="p-5">
                <h2 className="font-display text-xl text-primary">{item.title}</h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
