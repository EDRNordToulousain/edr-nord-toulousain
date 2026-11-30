import Link from "next/link";
import type { ReactNode } from "react";
import { categories, events, featuredEvents, site, tournament2027 } from "@/data/site-content";
import { ImageWithFallback } from "./ImageWithFallback";
import { Button, Card, Container, InfoGrid, PageHero, SectionTitle } from "./UI";
import { PresentationDetails } from "./PresentationDetails";
import { PartnerPage } from "./PartnerPage";
import { NewsPage } from "./NewsPage";
import { SeasonCalendar as MonthlySeasonCalendar } from "./SeasonCalendar";
import { TournamentCountdown } from "./TournamentCountdown";
import { EducatorGrid } from "./EducatorGrid";
import { GalleryPage } from "./GalleryPage";
import { MeetingsPage } from "./MeetingsPage";
import { SocialLinks } from "./SocialLinks";

const presentationParagraphs = [
  "Bienvenue à l’École de Rugby Nord Toulousain, un lieu d’apprentissage, de partage et de passion où chaque enfant peut découvrir le rugby, progresser à son rythme et grandir au sein d’un collectif.",
  "Du Baby Rugby aux U14, notre école accompagne les jeunes joueuses et joueurs dans un cadre bienveillant, structuré et convivial. Chaque séance est pensée pour leur permettre d’apprendre les bases du rugby, de développer leurs capacités et surtout de prendre plaisir à jouer ensemble.",
  "Au-delà du terrain, nous transmettons les valeurs qui font la force du rugby : le respect, la solidarité, l’engagement, le courage et l’esprit d’équipe.",
  "Grâce à l’investissement de nos éducateurs, de nos bénévoles, des familles, des communes partenaires et des entreprises locales, l’EDR Nord Toulousain fait vivre une aventure humaine qui rassemble tout un territoire.",
  "Notre ambition est simple : donner à chaque enfant le plaisir de jouer, l’envie d’apprendre et la fierté de porter les couleurs de l’EDR Nord Toulousain.",
];

function Presentation() {
  return <><PageHero title="Bienvenue à l’EDR Nord Toulousain" text="Un lieu d’apprentissage, de partage et de passion." /><Container className="py-16"><div className="mx-auto max-w-4xl space-y-5 text-lg leading-8 text-slate-700">{presentationParagraphs.map((p) => <p key={p}>{p}</p>)}</div><div className="mt-14 grid gap-5 md:grid-cols-3">{[
    ["Notre mission", "Faire découvrir le rugby dans un environnement accueillant, éducatif et adapté à chaque âge."],
    ["Notre engagement", "Accompagner chaque enfant dans sa progression sportive et humaine, dans le respect de son rythme et de sa personnalité."],
    ["Notre force", "Une équipe d’éducateurs, de bénévoles, de familles et de partenaires réunis autour d’une passion commune."],
  ].map(([title, text]) => <Card key={title}><h2 className="text-2xl font-black text-night">{title}</h2><p className="mt-4 leading-7 text-slate-600">{text}</p></Card>)}</div><ImageWithFallback src="/images/presentation-groupe.jpg" alt="Photo de groupe de l’EDR Nord Toulousain" placeholder="PHOTO DE GROUPE À VENIR" className="mt-14 aspect-[16/7] rounded-3xl" /><PresentationDetails /></Container></>;
}

function Categories() {
  return <><PageHero title="Les catégories" text="Du Baby Rugby aux U14, chaque enfant trouve un cadre adapté pour découvrir, apprendre et partager." /><Container className="py-16"><div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{categories.map((category) => <Card key={category.slug} className="overflow-hidden p-0"><ImageWithFallback src={category.image} alt={`Équipe ${category.name} de l’EDR Nord Toulousain`} placeholder={category.photoLabel} className="aspect-[4/3]" /><div className="p-6"><h2 className="text-3xl font-black text-night">{category.name}</h2><p className="mt-3 leading-7 text-slate-600">{category.intro}</p><div className="mt-6"><Button href={`/categories/${category.slug}`} variant="blue">Découvrir la catégorie</Button></div></div></Card>)}</div></Container></>;
}

function Category({ slug }: { slug: string }) {
  const category = categories.find((item) => item.slug === slug)!;
  return <><PageHero eyebrow="Les catégories" title={category.name} text={category.intro} /><Container className="py-12"><ImageWithFallback src={category.image} alt={`Photographie de l’équipe ${category.name}`} placeholder={category.photoLabel} objectFit="contain" background="light" className="aspect-[4/3] rounded-3xl shadow-card" /><section className="mt-8"><Card><SectionTitle kicker="À retenir">Informations sur les entraînements</SectionTitle><div className="mt-7"><InfoGrid items={[["Jours d’entraînement", category.training.days], ["Horaires", category.training.hours], ["Lieu d’entraînement", category.training.place], ["Adresse", category.training.address]]} /></div></Card></section><section className="mt-6"><Card><SectionTitle kicker="Encadrement">Les éducateurs</SectionTitle><p className="mt-4 text-slate-600">Retrouvez l’équipe éducative de la catégorie. Les portraits manquants seront ajoutés prochainement.</p><EducatorGrid educators={category.educators} /></Card></section><section className="mt-12 grid gap-6 lg:grid-cols-2"><Card><SectionTitle kicker="La catégorie">Jouer et progresser ensemble</SectionTitle><p className="mt-5 text-lg leading-8 text-slate-600">{category.intro} Cette catégorie permet aux enfants de développer leur pratique dans un cadre ludique, progressif et collectif.</p></Card><Card><SectionTitle kicker="Pratique">Informations pratiques</SectionTitle><div className="mt-6"><InfoGrid items={[["Équipement conseillé", category.practical.equipment], ["Documents nécessaires", category.practical.documents], ["Contact de la catégorie", category.practical.contact]]} /></div></Card></section></Container></>;
}

function Boutique() {
  return <><PageHero title="La boutique de l’EDR Nord Toulousain" text="Les couleurs de l’école, bientôt disponibles pour toute la famille." /><Container className="py-16"><Card className="border-red/20 bg-red/5 text-center"><p className="text-3xl font-black text-red">Boutique en cours de construction</p><p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">Les équipements et articles aux couleurs de l’EDR Nord Toulousain seront bientôt disponibles sur cette page.</p></Card><div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{["Maillots", "Shorts", "Sweats", "Accessoires", "Articles supporters"].map((item) => <Card key={item} className="grid min-h-52 place-items-center text-center"><div><span className="text-4xl">👕</span><h2 className="mt-4 text-xl font-black">{item}</h2><p className="mt-2 text-sm text-slate-500">À venir</p></div></Card>)}</div></Container></>;
}

function CalendarHub({ type }: { type?: "plateaux" | "tournois" }) {
  if (!type) return <><PageHero title="Le calendrier de l’EDR" text="Retrouvez prochainement les dates des plateaux et des tournois." /><Container className="grid gap-6 py-16 md:grid-cols-2"><Choice title="Plateaux" text="Les rencontres de la saison par catégorie." href="/calendrier/plateaux" /><Choice title="Tournois" text="Les tournois auxquels participe l’école." href="/calendrier/tournois" /></Container></>;
  const title = type === "plateaux" ? "Plateaux" : "Tournois";
  return <><PageHero title={title} text={`Consultez le calendrier des ${title.toLowerCase()} de l’EDR.`} /><Container className="py-16"><Choice title={`${title} — Saison 2026-2027`} text={type === "plateaux" ? "Toutes les dates officielles, catégorie par catégorie." : "Les dates et lieux officiels seront publiés prochainement."} href={`/calendrier/${type}/saison-2026-2027`} /></Container></>;
}

function SeasonCalendar({ type }: { type: "plateaux" | "tournois" }) {
  const title = type === "plateaux" ? "Plateaux" : "Tournois";
  return <><PageHero title={`${title} — Saison 2026-2027`} text={type === "plateaux" ? "Les dates officielles de la saison, avec un lieu à compléter pour chaque catégorie." : `Un calendrier mensuel prêt à accueillir les dates officielles des ${title.toLowerCase()}.`} /><Container className="py-16"><MonthlySeasonCalendar type={type} /></Container></>;
}

function Choice({ title, text, href }: { title: string; text: string; href: string }) {
  return <Card><span className="text-4xl" aria-hidden="true">📅</span><h2 className="mt-5 text-3xl font-black">{title}</h2><p className="mt-3 text-slate-600">{text}</p><div className="mt-6"><Button href={href} variant="blue">Consulter</Button></div></Card>;
}

function Tournament({ edition = false }: { edition?: boolean }) {
  if (!edition) {
    return (
      <>
        <PageHero
          title="Le tournoi de l’EDR Nord Toulousain"
          text="Un grand rendez-vous sportif et convivial porté par l’école de rugby."
        />
        <Container className="py-16">
          <Choice
            title="Édition 2027"
            text="Découvrez les premières informations sur la prochaine édition."
            href="/tournoi-edr/2027"
          />
        </Container>
      </>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Rendez-vous officiel"
        title="Tournoi de l’EDR Nord Toulousain — Édition 2027"
        text="L’EDR Nord Toulousain prépare son tournoi 2027. Les équipes participantes, le programme, les horaires et les modalités d’inscription seront annoncés prochainement."
      />
      <Container className="py-16">
        <div className="mb-8 rounded-3xl border-2 border-red bg-white p-6 text-center shadow-card">
          <p className="text-sm font-black uppercase tracking-[.18em] text-red">Date officielle</p>
          <p className="mt-2 text-3xl font-black text-night sm:text-5xl">{tournament2027.date}</p>
        </div>
        <TournamentCountdown target={tournament2027.target} />
        <a
          href={tournament2027.poster}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 block rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-blue"
        >
          <ImageWithFallback
            src={tournament2027.poster}
            alt="Affiche du tournoi 2027 de l’EDR Nord Toulousain"
            placeholder="Affiche officielle à venir"
            note="Le visuel pourra être ajouté sans modifier la page."
            objectFit="contain"
            background="light"
            className="mx-auto aspect-[3/4] max-h-[56rem] max-w-3xl rounded-3xl shadow-card"
          />
        </a>
        <div className="mt-8">
          <InfoGrid
            items={[
              ["Lieu", tournament2027.place],
              ["Catégories concernées", tournament2027.categories],
              ["Horaires", tournament2027.hours],
              ["Inscriptions", tournament2027.registration],
            ]}
          />
        </div>
      </Container>
    </>
  );
}

const tournamentFeatures = {
  "le-tournoi": {
    image: "/images/tournoi/programme-tournoi.webp",
    alt: "Le tournoi du Nord Toulousain Rugby Festival",
  },
  "village-rugby": {
    image: "/images/tournoi/village-rugby.webp",
    alt: "Le village rugby du Nord Toulousain Rugby Festival",
  },
  "village-gourmand": {
    image: "/images/tournoi/village-gourmand.webp",
    alt: "Le village gourmand du Nord Toulousain Rugby Festival",
  },
  ambiance: {
    image: "/images/tournoi/ambiance.webp",
    alt: "L’ambiance du Nord Toulousain Rugby Festival",
  },
} as const;

function TournamentHeading({ children }: { children: ReactNode }) {
  return <h2 className="text-2xl font-black tracking-tight text-night sm:text-3xl">{children}</h2>;
}

function TournamentList({ items }: { items: { icon: string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="font-black text-night"><span className="mr-2" aria-hidden="true">{item.icon}</span>{item.title}</p>
          <p className="mt-2 leading-7 text-slate-600">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

function TournamentLink({ href, icon, title, text, external = false }: { href: string; icon: string; title: string; text: string; external?: boolean }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full items-start gap-4 rounded-2xl border-2 border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-blue hover:shadow-card focus:outline-none focus-visible:ring-4 focus-visible:ring-blue/30"
    >
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mist text-2xl" aria-hidden="true">{icon}</span>
      <span>
        <span className="block font-black text-night group-hover:text-blue">{title} <span aria-hidden="true">↗</span></span>
        <span className="mt-1 block text-sm leading-6 text-slate-600">{text}{external ? " — Source officielle" : ""}</span>
      </span>
    </a>
  );
}

function TournamentContent({ slug }: { slug: keyof typeof tournamentFeatures }) {
  if (slug === "ambiance") {
    return (
      <div className="space-y-10">
        <section className="space-y-4">
          <TournamentHeading>🎺 Une ambiance festive tout au long de la journée</TournamentHeading>
          <p className="leading-8 text-slate-700">Pour faire vibrer le tournoi et accompagner les rencontres, des <strong className="font-black text-night">bandas</strong> seront présentes pour mettre l’ambiance sur et autour des terrains ! 🎶</p>
          <p className="leading-8 text-slate-700">Musique, cuivres, rythmes entraînants et bonne humeur viendront rythmer cette journée. De quoi encourager les équipes, faire danser les supporters et donner à notre tournoi une véritable atmosphère de fête populaire et de rugby ! 🏉🥳</p>
        </section>
        <section className="space-y-4 rounded-3xl bg-mist p-6 sm:p-8">
          <TournamentHeading>📣 Du spectacle avec nos cheerleaders</TournamentHeading>
          <p className="leading-8 text-slate-700">Place au spectacle avec une représentation de <strong className="font-black text-night">cheerleading</strong> ! ✨</p>
          <p className="leading-8 text-slate-700">Une animation dynamique et pleine d’énergie qui viendra ponctuer la journée. Chorégraphies, musique, mouvements synchronisés et bonne humeur : un moment de divertissement à partager en famille et à applaudir entre deux rencontres. 👏</p>
        </section>
      </div>
    );
  }

  if (slug === "village-rugby") {
    return (
      <div className="space-y-8">
        <section className="space-y-4">
          <TournamentHeading>🎯 Le Village Rugby : des défis pour tous !</TournamentHeading>
          <p className="leading-8 text-slate-700">Parce que le rugby se vit aussi en dehors du terrain, un véritable Village Rugby accueillera petits et grands. 🏉</p>
        </section>
        <TournamentList items={[
          { icon: "🏆", title: "Challenges sportifs", text: "Précision au pied, concours de passes, tirs au drop, défis d’adresse et de vitesse… Venez tester vos qualités de rugbyman !" },
          { icon: "📣", title: "Initiation au cheerleading", text: "L’occasion de découvrir cette discipline et de s’essayer à quelques mouvements." },
          { icon: "🎨", title: "Fresque participative", text: "Chacun pourra apporter sa touche à une œuvre collective aux couleurs du rugby et du tournoi." },
          { icon: "🛍️", title: "Stands équipementiers et rugby", text: "Découvrez des équipements, accessoires et produits autour de notre sport favori." },
        ]} />
        <p className="rounded-2xl bg-blue px-6 py-5 text-center text-lg font-bold leading-8 text-white">Un espace vivant et convivial où chacun pourra participer, découvrir et s’amuser ! 😄</p>
      </div>
    );
  }

  if (slug === "village-gourmand") {
    return (
      <div className="space-y-10">
        <section className="space-y-4">
          <TournamentHeading>🍴 Un Village Gourmand pour se régaler</TournamentHeading>
          <p className="leading-8 text-slate-700">Parce qu’une belle fête passe aussi par les plaisirs de la table, un espace gourmand sera proposé tout au long de la journée.</p>
        </section>
        <TournamentList items={[
          { icon: "🌭", title: "La traditionnelle Saucisse Party", text: "L’incontournable du tournoi, préparée avec le sourire par nos bénévoles !" },
          { icon: "🍦", title: "Douceurs sucrées et glaces", text: "De quoi régaler et rafraîchir petits et grands avec LC.food." },
          { icon: "🥘", title: "Une soirée espagnole", text: "Une grande paëlla à partager pour prolonger la fête entre supporters, familles et amis." },
        ]} />
        <section className="rounded-3xl bg-night p-6 text-white sm:p-8">
          <p className="text-sm font-black uppercase tracking-[.18em] text-coral">La fête continue</p>
          <h2 className="mt-2 text-2xl font-black sm:text-3xl">🇪🇸 Une soirée espagnole pour prolonger la fête !</h2>
          <p className="mt-5 leading-8 text-white/80">Parce que nous ne voulons pas que la fête s’arrête au coup de sifflet final, rendez-vous pour une grande soirée placée sous le signe de la convivialité, de la musique et du partage.</p>
          <ul className="mt-5 space-y-3 text-white/90">
            <li>🎶 Une ambiance espagnole et festive</li>
            <li>🥘 Une grande paëlla à partager</li>
            <li>💃 Musique et rythmes espagnols</li>
            <li>❤️ Un moment chaleureux réunissant joueurs, familles, bénévoles, éducateurs et supporters</li>
          </ul>
          <a href="https://www.helloasso.com/associations/ecole-de-rugbynord-toulousain/boutiques/tournoi-gerard-guigne-2027" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-red px-6 py-3 text-center font-black text-white transition hover:bg-coral focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40">Réserver votre paëlla sur HelloAsso <span className="ml-2" aria-hidden="true">↗</span></a>
        </section>
        <p className="text-center text-lg font-bold leading-8 text-night">Une restauration conviviale pour reprendre des forces entre deux matchs et profiter pleinement de l’événement jusqu’en soirée ! 😋</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <p className="inline-flex rounded-full bg-red/10 px-4 py-2 text-sm font-black uppercase tracking-wider text-red">🏉 Samedi 5 juin 2027 · Bruguières</p>
        <TournamentHeading>Le grand tournoi de rugby de l’École de Rugby Nord Toulousain</TournamentHeading>
        <p className="leading-8 text-slate-700">Le samedi 5 juin 2027, l’École de Rugby Nord Toulousain organise son grand tournoi annuel à Bruguières. Un rendez-vous sportif incontournable qui réunira de nombreuses écoles de rugby venues de différents territoires pour une journée placée sous le signe du jeu, du partage et de la passion du ballon ovale. ❤️💙</p>
        <p className="leading-8 text-slate-700">Des catégories jeunes, des U8 aux U14, se retrouveront sur les terrains pour défendre les couleurs de leur club, se confronter à de nouvelles équipes et partager les valeurs fondamentales de notre sport : respect, solidarité, engagement, dépassement de soi et esprit d’équipe. 🤝</p>
        <p className="leading-8 text-slate-700">Tout au long de la journée, les jeunes joueurs enchaîneront les rencontres dans un esprit de compétition positive, où le plaisir de jouer, la progression et la convivialité resteront au cœur de chaque match. 🏆</p>
      </section>

      <section className="rounded-3xl bg-mist p-6 sm:p-8">
        <TournamentHeading>📋 Préparez votre participation</TournamentHeading>
        <p className="mt-3 leading-7 text-slate-600">Retrouvez toutes les informations utiles et anticipez les repas de vos joueurs, éducateurs et accompagnateurs.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <TournamentLink href="/documents/tournoi/dossier-tournoi-gerard-guigne-2027-partie-1.pdf" icon="📄" title="Programme et inscription" text="Présentation, restauration, horaires et déroulé détaillé de la journée." />
          <TournamentLink href="/documents/tournoi/dossier-tournoi-gerard-guigne-2027-partie-2.pdf" icon="🗺️" title="Règlement et plans d’accès" text="Règlement sportif, charte, accès au complexe et stationnement." />
          <TournamentLink href="https://www.helloasso.com/associations/ecole-de-rugbynord-toulousain/boutiques/tournoi-gerard-guigne-2027" icon="🍽️" title="Réserver les repas sur HelloAsso" text="Préparez sereinement votre journée en réservant les repas à l’avance." />
        </div>
      </section>

      <section className="rounded-3xl bg-night p-6 text-white sm:p-8">
        <p className="text-sm font-black uppercase tracking-[.18em] text-coral">Organisez votre venue</p>
        <h2 className="mt-2 text-2xl font-black sm:text-3xl">🧳 Construisez votre séjour autour de notre tournoi</h2>
        <p className="mt-4 max-w-3xl leading-8 text-white/80">Vous venez de loin ? Retrouvez des solutions pratiques pour accueillir votre groupe et profitez de votre passage dans le Nord Toulousain pour découvrir la Ville rose.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <TournamentLink href="/documents/tournoi/hebergements-groupes-tournoi-gerard-guigne-2027.pdf" icon="🏨" title="Où loger avec votre groupe ?" text="Consultez notre sélection d’hébergements à proximité du tournoi." />
          <TournamentLink href="https://www.toulouse-tourisme.com/assets/uploads/sites/3/2024/02/toulouse-en-10-lieux.pdf" icon="📍" title="Que voir et que faire pendant votre séjour à Toulouse ?" text="Découvrez dix lieux incontournables pour profiter pleinement de votre passage dans la Ville rose." external />
        </div>
      </section>
    </div>
  );
}

function TournamentFeature({ slug }: { slug: string }) {
  const feature = tournamentFeatures[slug as keyof typeof tournamentFeatures];

  if (!feature) return null;

  return (
    <Container className="py-12 sm:py-16">
      <ImageWithFallback
        src={feature.image}
        alt={feature.alt}
        placeholder={feature.alt}
        objectFit="cover"
        background="light"
        className="mx-auto aspect-[3/2] w-full rounded-3xl shadow-card lg:max-w-4xl"
      />
      <div className="mx-auto mt-8 max-w-4xl text-base sm:mt-10 sm:text-lg">
        <TournamentContent slug={slug as keyof typeof tournamentFeatures} />
      </div>
    </Container>
  );
}

function LotoEvent() {
  const event = featuredEvents.loto;

  return (
    <>
      <PageHero
        eyebrow="Rendez-vous de l’EDR"
        title="Loto du 11 octobre 2026"
        text="Dimanche 11 octobre 2026 à 15h · Salle Xeraco à Bruguières"
      />
      <Container className="py-16">
        <InfoGrid items={[["Date", event.date], ["Heure", event.time], ["Lieu", event.place], ["Commune", event.city]]} />
        <a
          href={event.poster}
          target="_blank"
          rel="noopener noreferrer"
          className="mx-auto mt-10 block max-w-3xl rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-blue"
        >
          <ImageWithFallback
            src={event.poster}
            alt="Affiche officielle du loto de l’EDR Nord Toulousain du 11 octobre 2026"
            placeholder="Affiche du loto"
            objectFit="contain"
            background="light"
            className="aspect-[941/1672] w-full rounded-3xl shadow-card"
          />
        </a>
        <Card className="mx-auto mt-10 max-w-3xl text-center">
          <h2 className="text-2xl font-black text-night">Partenaires</h2>
          <p className="mt-3 text-slate-500">Partenaires à venir</p>
        </Card>
      </Container>
    </>
  );
}

function VideGrenierEvent() {
  const event = featuredEvents.videGrenier;

  return (
    <>
      <PageHero
        eyebrow="Rendez-vous de l’EDR"
        title="Vide-grenier du 8 novembre 2026"
        text="Espace / Salle des Deux Mers et boulodrome — Lespinasse"
      />
      <Container className="py-16">
        <InfoGrid items={[["Date", event.date], ["Lieu", event.place], ["Commune", event.city]]} />

        <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,.72fr)] lg:items-start">
          <a
            href={event.poster}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-3xl focus:outline-none focus-visible:ring-4 focus-visible:ring-blue"
          >
            <ImageWithFallback
              src={event.poster}
              alt="Affiche officielle du vide-grenier de l’EDR Nord Toulousain du 8 novembre 2026"
              placeholder="Affiche du vide-grenier"
              objectFit="contain"
              background="light"
              className="aspect-[1138/1402] w-full rounded-3xl shadow-card"
            />
          </a>

          <div className="space-y-6">
            <Card className="border-2 border-red">
              <p className="text-sm font-black uppercase tracking-[.16em] text-red">Intérieur</p>
              <p className="mt-3 text-3xl font-black text-night">{event.prices.indoor}</p>
              <p className="mt-3 font-bold text-slate-600">{event.prices.indoorIncluded}</p>
            </Card>
            <Card className="border-2 border-blue">
              <p className="text-sm font-black uppercase tracking-[.16em] text-blue">Extérieur</p>
              <p className="mt-3 text-3xl font-black text-night">{event.prices.outdoor}</p>
            </Card>
            <Card className="bg-mist text-center">
              <p className="leading-7 text-slate-700">Réservez directement votre emplacement en ligne via HelloAsso.</p>
              <a
                href={event.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-red px-6 py-4 text-center text-lg font-black text-white transition hover:bg-coral focus:outline-none focus-visible:ring-4 focus-visible:ring-blue/40"
              >
                Réserver mon emplacement<span className="sr-only"> sur HelloAsso (nouvel onglet)</span>
              </a>
              <p className="mt-3 text-sm font-bold text-blue">Lien officiel de réservation HelloAsso</p>
            </Card>
          </div>
        </div>
      </Container>
    </>
  );
}

function Events({ slug }: { slug?: string }) {
  if (!slug) return <><PageHero title="Les événements" text="Des moments pour se retrouver, partager et faire vivre le collectif." /><Container className="grid gap-6 py-16 sm:grid-cols-2 lg:grid-cols-3">{events.map((event) => {
    const isYardSale = event.slug === "vide-grenier" && "venue" in event && "commune" in event;
    const isLoto = event.slug === "loto";

    return <Card key={event.slug} className={isYardSale || isLoto ? "border-blue/30 bg-blue/5" : undefined}><span className="text-4xl" aria-hidden="true">{isYardSale ? "🧺" : isLoto ? "🎱" : "🎉"}</span><h2 className="mt-4 text-2xl font-black">{event.title}</h2>{isYardSale ? <div className="mt-4 space-y-2 text-slate-700"><p><strong className="text-night">📅 Date :</strong> {event.date}</p><p><strong className="text-night">📍 Lieu :</strong> {event.venue}</p><p><strong className="text-night">🏘️ Commune :</strong> {event.commune}</p></div> : <p className="mt-3 text-slate-500">{isLoto ? "11 octobre 2026 · 15h · Bruguières" : "Informations à venir"}</p>}<div className="mt-6"><Button href={`/evenements/${event.slug}`} variant="blue">Découvrir</Button></div></Card>;
  })}</Container></>;
  if (slug === "loto") return <LotoEvent />;
  if (slug === "vide-grenier") return <VideGrenierEvent />;
  const event = events.find((item) => item.slug === slug)!;
  const date = "date" in event ? event.date : "À venir";
  const categoriesLabel = "categories" in event ? event.categories : undefined;
  const futureSections = event.slug === "voyage-fin-annee"
    ? ["Destination", "Dates", "Programme", "Transport", "Hébergement", "Informations pratiques", "Photographies"]
    : ["Affiche", "Présentation de l’événement", "Partenaires", "Photographies"];
  return <><PageHero title={event.title} text="Toutes les informations concernant cet événement seront communiquées prochainement." /><Container className="py-16"><InfoGrid items={[["Date", date], ["Heure", "À venir"], ["Lieu", "À venir"], ...(categoriesLabel ? [["Catégories concernées", categoriesLabel] as const] : [])]} />{event.slug === "noel" && <p className="mt-5 rounded-2xl bg-red/10 p-5 font-bold text-red">Plus d’informations à venir</p>}<div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{futureSections.map((item) => <Card key={item}><h2 className="text-xl font-black">{item}</h2><p className="mt-3 text-slate-500">Informations à venir</p></Card>)}</div></Container></>;
}

function Partners({ type }: { type?: "mairies" | "entreprises" }) {
  return <PartnerPage type={type} />;
}

function Contact() {
  return <><PageHero title="Nous contacter" text="Une question sur l’école de rugby ? Retrouvez ici nos coordonnées." /><Container className="py-16"><div className="grid gap-6 lg:grid-cols-2"><Card><h2 className="text-3xl font-black">École de Rugby Nord Toulousain</h2><h3 className="mt-7 text-lg font-black text-night">Siège social de l’association</h3><address className="mt-2 not-italic leading-8 text-slate-600">{site.address[0]}<br />{site.address[1]}</address><div className="mt-7 grid gap-4"><div className="rounded-2xl bg-mist p-5"><h3 className="font-black text-night">Contact général</h3><a href={`mailto:${site.email}`} className="mt-2 block break-all font-bold text-blue underline">{site.email}</a></div><div className="rounded-2xl bg-mist p-5"><h3 className="font-black text-night">Partenariats</h3><a href={`mailto:${site.partnershipEmail}`} className="mt-2 block break-all font-bold text-blue underline">{site.partnershipEmail}</a></div></div><div className="mt-7"><h3 className="mb-3 font-black text-night">Retrouvez-nous sur les réseaux sociaux</h3><SocialLinks /></div></Card><div className="grid min-h-96 place-items-center overflow-hidden rounded-3xl bg-white p-8 shadow-card ring-1 ring-slate-200"><ImageWithFallback src="/images/logo-edr.png" alt="Logo officiel de l’EDR Nord Toulousain" placeholder="Logo de l’EDR Nord Toulousain" objectFit="contain" background="light" className="h-80 w-full max-w-lg rounded-3xl" /></div></div></Container></>;
}

function Legal({ privacy = false }: { privacy?: boolean }) {
  return <><PageHero title={privacy ? "Politique de confidentialité" : "Mentions légales"} /><Container className="py-16"><Card><h2 className="text-2xl font-black">Informations officielles à venir</h2>{!privacy && <p className="mt-5 font-bold text-night">SIRET : {site.siret}</p>}<p className="mt-5 text-lg leading-8 text-slate-600">Cette page sera complétée avec les informations légales officielles de l’EDR Nord Toulousain.</p></Card></Container></>;
}

export function PageRenderer({ path }: { path: string }) {
  const parts = path.split("/");
  if (path === "presentation") return <Presentation />;
  if (path === "categories") return <Categories />;
  if (parts[0] === "categories") return <Category slug={parts[1]} />;
  if (path === "boutique") return <Boutique />;
  if (path === "calendrier") return <CalendarHub />;
  if (path === "calendrier/plateaux") return <CalendarHub type="plateaux" />;
  if (path === "calendrier/tournois") return <CalendarHub type="tournois" />;
  if (path === "calendrier/plateaux/saison-2026-2027") return <SeasonCalendar type="plateaux" />;
  if (path === "calendrier/tournois/saison-2026-2027") return <SeasonCalendar type="tournois" />;
  if (path === "tournoi-edr") return <Tournament edition />;
  if (path === "tournoi-edr/2027") return <Tournament edition />;
  if (parts[0] === "tournoi-edr" && parts[1]) return <TournamentFeature slug={parts[1]} />;
  if (path === "galerie") return <GalleryPage />;
  if (path === "actualites") return <NewsPage />;
  if (path === "evenements") return <Events />;
  if (parts[0] === "evenements") return <Events slug={parts[1]} />;
  if (path === "partenaires") return <Partners />;
  if (path === "partenaires/mairies") return <Partners type="mairies" />;
  if (path === "partenaires/entreprises") return <Partners type="entreprises" />;
  if (path === "reunions") return <MeetingsPage />;
  if (path === "reunions/calendrier") return <MeetingsPage section="calendar" />;
  if (path === "reunions/comptes-rendus") return <MeetingsPage section="minutes" />;
  if (path === "contact") return <Contact />;
  if (path === "mentions-legales") return <Legal />;
  if (path === "politique-de-confidentialite") return <Legal privacy />;
  return <div className="py-24 text-center"><h1 className="text-4xl font-black">Page introuvable</h1><Link href="/" className="mt-6 inline-block text-blue underline">Retour à l’accueil</Link></div>;
}
