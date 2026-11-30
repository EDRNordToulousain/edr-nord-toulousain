"use client";

import { useState } from "react";
import { ImageWithFallback } from "./ImageWithFallback";

const tournamentSections = [
  {
    id: "tournoi",
    label: "Le tournoi",
    image: "/images/tournoi/programme-tournoi.webp",
    alt: "Le tournoi du Nord Toulousain Rugby Festival",
    description:
      "Une grande journée de rugby placée sous le signe du jeu, du partage et de la convivialité. Les catégories, les équipes participantes et les différents challenges seront présentés prochainement.",
  },
  {
    id: "village-rugby",
    label: "Le village rugby",
    image: "/images/tournoi/village-rugby.webp",
    alt: "Le village rugby du Nord Toulousain Rugby Festival",
    description:
      "Autour des terrains, le Village Rugby proposera différentes animations et expériences à découvrir en famille. Le programme complet et les intervenants seront annoncés au fil des prochaines semaines.",
  },
  {
    id: "village-gourmand",
    label: "Le village gourmand",
    image: "/images/tournoi/village-gourmand.webp",
    alt: "Le village gourmand du Nord Toulousain Rugby Festival",
    description:
      "Une offre de restauration salée et sucrée accompagnera la journée, avec plusieurs temps gourmands prévus. Les menus, les horaires et les différentes propositions seront précisés prochainement.",
  },
  {
    id: "ambiance",
    label: "L’ambiance",
    image: "/images/tournoi/ambiance.webp",
    alt: "L’ambiance du Nord Toulousain Rugby Festival",
    description:
      "Musique, animations et moments festifs rythmeront le tournoi pour faire vibrer les terrains et le village. Les groupes et animations présents seront dévoilés progressivement.",
  },
] as const;

type TournamentSectionId = (typeof tournamentSections)[number]["id"];

export function TournamentTabs() {
  const [activeId, setActiveId] = useState<TournamentSectionId>("tournoi");
  const activeSection =
    tournamentSections.find((section) => section.id === activeId) ?? tournamentSections[0];

  return (
    <section className="mt-14" aria-labelledby="festival-programme-title">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-black uppercase tracking-[.18em] text-red">
          Bien plus qu’un tournoi
        </p>
        <h2 id="festival-programme-title" className="mt-3 text-3xl font-black text-night sm:text-4xl">
          Découvrez les temps forts de la journée
        </h2>
        <p className="mt-4 leading-7 text-slate-600">
          Le programme du 5 juin 2027 se prépare. De nouvelles informations seront ajoutées
          régulièrement à mesure des confirmations.
        </p>
      </div>

      <div
        className="mt-8 grid grid-cols-2 gap-2 rounded-3xl bg-white p-2 shadow-card lg:grid-cols-4"
        role="tablist"
        aria-label="Programme du Nord Toulousain Rugby Festival"
      >
        {tournamentSections.map((section) => {
          const isActive = section.id === activeId;
          return (
            <button
              key={section.id}
              id={`tab-${section.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${section.id}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveId(section.id)}
              className={`min-h-14 rounded-2xl px-3 py-3 text-sm font-black transition focus:outline-none focus-visible:ring-4 focus-visible:ring-blue/40 sm:text-base ${
                isActive
                  ? "bg-red text-white shadow-md"
                  : "bg-mist text-night hover:bg-blue/10 hover:text-blue"
              }`}
            >
              {section.label}
            </button>
          );
        })}
      </div>

      <article
        id={`panel-${activeSection.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeSection.id}`}
        className="mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card"
      >
        <ImageWithFallback
          src={activeSection.image}
          alt={activeSection.alt}
          placeholder={activeSection.label}
          objectFit="cover"
          background="light"
          className="aspect-[3/2] w-full"
        />
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl font-black text-night sm:text-3xl">{activeSection.label}</h3>
          <p className="mt-4 max-w-4xl text-base leading-7 text-slate-600 sm:text-lg">
            {activeSection.description}
          </p>
          <p className="mt-5 text-sm font-bold text-red">Programme détaillé à venir</p>
        </div>
      </article>
    </section>
  );
}
