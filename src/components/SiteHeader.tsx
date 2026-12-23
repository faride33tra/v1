import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logoAsb from "@/assets/logo.jpeg";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/actualites", label: "Galerie" },
  { to: "/a-propos", label: "À propos" },
  { to: "/tarifs", label: "Tarifs" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-3 leading-tight">
          <img
            src={logoAsb}
            alt="Logo Agence Soudou Baaba"
            width={48}
            height={48}
            className="h-10 w-10 object-contain md:h-12 md:w-12"
          />
          <span>
            <span className="block font-display text-2xl text-primary">Soudou Baaba</span>
            <span className="eyebrow">Hajj &amp; Omra</span>
          </span>
        </Link>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-muted-foreground transition-colors hover:text-primary"
              activeProps={{ className: "text-sm text-primary" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary">
            Réserver
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          className="text-primary md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav aria-label="Navigation mobile" className="border-t border-border px-6 py-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-muted-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
