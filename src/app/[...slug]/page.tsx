import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageRenderer } from "@/components/PageRenderer";
import { allPaths, categories, events, site } from "@/data/site-content";

type Props = { params: Promise<{ slug: string[] }> };

const titles: Record<string, string> = {
  presentation: "Présentation de l’EDR",
  categories: "Les catégories",
  boutique: "La boutique",
  calendrier: "Calendrier",
  "calendrier/plateaux": "Les plateaux",
  "calendrier/plateaux/saison-2026-2027": "Plateaux — Saison 2026-2027",
  "calendrier/tournois": "Les tournois",
  "calendrier/tournois/saison-2026-2027": "Tournois — Saison 2026-2027",
  "tournoi-edr": "Le tournoi de l’EDR",
  "tournoi-edr/2027": "Tournoi de l’EDR — Édition 2027",
  "tournoi-edr/le-tournoi": "Le tournoi — Nord Toulousain Rugby Festival",
  "tournoi-edr/village-rugby": "Le village rugby — Nord Toulousain Rugby Festival",
  "tournoi-edr/village-gourmand": "Le village gourmand — Nord Toulousain Rugby Festival",
  "tournoi-edr/ambiance": "L’ambiance — Nord Toulousain Rugby Festival",
  galerie: "Galerie photos",
  actualites: "Les actualités de l’EDR Nord Toulousain",
  evenements: "Les événements",
  reunions: "Réunions",
  "reunions/calendrier": "Calendrier des réunions",
  "reunions/comptes-rendus": "Comptes rendus de réunion",
  partenaires: "Nos partenaires",
  "partenaires/mairies": "Les mairies partenaires",
  "partenaires/entreprises": "Les entreprises partenaires",
  contact: "Nous contacter",
  "mentions-legales": "Mentions légales",
  "politique-de-confidentialite": "Politique de confidentialité",
};

categories.forEach((category) => { titles[`categories/${category.slug}`] = `Catégorie ${category.name}`; });
events.forEach((event) => { titles[`evenements/${event.slug}`] = event.title; });

export function generateStaticParams() {
  return allPaths.map((path) => ({ slug: path.slice(1).split("/") }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const path = (await params).slug.join("/");
  const title = titles[path] ?? site.name;
  const description = path === "tournoi-edr/2027"
    ? "Tournoi de l’EDR Nord Toulousain le samedi 5 juin 2027 : compte à rebours et informations pratiques."
    : path === "actualites"
      ? "Actualités de l’École de Rugby Nord Toulousain : loto du 11 octobre 2026, vide-grenier du 8 novembre 2026 et rendez-vous du club."
      : path === "evenements/loto"
        ? "Loto de l’EDR Nord Toulousain le dimanche 11 octobre 2026 à 15h, Salle Xeraco à Bruguières."
        : path === "evenements/vide-grenier"
          ? "Vide-grenier de l’EDR Nord Toulousain le dimanche 8 novembre 2026 à Lespinasse : tarifs exposants et réservation HelloAsso."
          : `${title} : informations officielles de l’École de Rugby Nord Toulousain.`;
  return {
    title,
    description,
    alternates: { canonical: `/${path}` },
    openGraph: {
      title: `${title} | EDR Nord Toulousain`,
      description,
      url: `/${path}`,
      images: path === "evenements/loto"
        ? ["/images/events/loto-11-octobre-2026-v2.jpeg"]
        : path === "evenements/vide-grenier"
          ? ["/images/events/vide-grenier-8-novembre-2026.jpeg"]
          : undefined,
    },
  };
}

export default async function CatchAllPage({ params }: Props) {
  const path = (await params).slug.join("/");
  if (!allPaths.includes(`/${path}` as (typeof allPaths)[number])) notFound();
  return <PageRenderer path={path} />;
}
