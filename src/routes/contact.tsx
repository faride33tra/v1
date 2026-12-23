import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import contactBackground from "../assets/contact-optimized.jpg";

const SITE_URL = "https://soudou-baaba.com.bf";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Soudou Baaba à Bobo-Dioulasso — Hajj et Omra" },
      {
        name: "description",
        content:
          "Contactez l’agence Soudou Baaba, Place de la femme à Bobo-Dioulasso, pour votre Hajj ou votre Omra : téléphone, e-mail et WhatsApp.",
      },
      {
        name: "keywords",
        content: "contact Soudou Baaba, réserver Hajj Burkina Faso, réserver Omra Burkina Faso, demande de devis pèlerinage",
      },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Contact Soudou Baaba — Bobo-Dioulasso" },
      {
        property: "og:description",
        content: "Retrouvez l’agence Soudou Baaba, Place de la femme à Bobo-Dioulasso.",
      },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { property: "twitter:title", content: "Contact Soudou Baaba à Bobo-Dioulasso" },
      {
        property: "twitter:description",
        content: "Contactez l’agence Soudou Baaba, Place de la femme à Bobo-Dioulasso.",
      },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <header className="border-b border-border bg-ivory">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="eyebrow">Nous écrire</p>
          <h1 className="mt-3 font-display text-4xl text-primary rule-gold md:text-5xl">Contact</h1>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Pour toute question sur un programme, une réservation ou un accompagnement au pèlerinage,
            notre équipe est à votre disposition.
          </p>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${contactBackground})` }}
        />

        <div className="relative mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-3xl border border-border/70 bg-background/90 p-8 shadow-xl">
            <h2 className="font-display text-2xl text-primary">Coordonnées</h2>
            <ul className="mt-6 space-y-5 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <Phone size={18} className="mt-0.5 text-gold" />
                <div>
                  <a href="tel:+22652858882" className="block text-primary hover:text-gold">
                    +226 52 85 88 82
                  </a>
                  <a href="tel:+22670337640" className="block text-primary hover:text-gold">
                    +226 70 33 76 40
                  </a>
                </div>
              </li>
              <li className="flex gap-3">
                <Mail size={18} className="mt-0.5 text-gold" />
                <a href="mailto:diallomaliki41@gmail.com" className="text-primary hover:text-gold">
                  diallomaliki41@gmail.com
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin size={18} className="mt-0.5 text-gold" />
                <span>Place de la femme, Bobo-Dioulasso, Burkina Faso</span>
              </li>
            </ul>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Horaires d&apos;ouverture : du lundi au samedi, 9h — 18h. Un rendez-vous en agence peut
              aussi être organisé pour préparer votre dossier.
            </p>
          </div>

          <div className="rounded-3xl bg-primary p-8 text-primary-foreground shadow-xl">
            <p className="eyebrow text-primary-foreground/80">Contact rapide</p>
            <h2 className="mt-3 font-display text-3xl">Prêt à vous lancer ?</h2>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/85">
              Envoyez-nous un message direct sur WhatsApp pour obtenir un accompagnement rapide et un
              retour personnalisé.
            </p>
            <a
              href="https://wa.me/22675023388"
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-gold px-6 py-3 font-medium text-primary transition-transform hover:translate-y-[-1px]"
            >
              <MessageCircle size={18} />
              Contacter sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
