"use client";

import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/Logo";

const CATEGORIES = ["U6", "U8", "U10", "U12", "U14"] as const;
const STORAGE_KEY = "edr-score-board-v1";

type Category = (typeof CATEGORIES)[number];
type TeamSide = "edr" | "opponent";
type Match = {
  id: string;
  date: string;
  category: Category;
  opponent: string;
  edrTries: number;
  opponentTries: number;
  createdAt: number;
};

function todayInFrance() {
  return new Intl.DateTimeFormat("fr-CA", {
    timeZone: "Europe/Paris",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));
}

function triesLabel(value: number) {
  return `${value} ${value > 1 ? "essais" : "essai"}`;
}

function isMatch(value: unknown): value is Match {
  if (!value || typeof value !== "object") return false;
  const match = value as Partial<Match>;
  return Boolean(
    typeof match.id === "string" &&
      typeof match.date === "string" &&
      CATEGORIES.includes(match.category as Category) &&
      typeof match.opponent === "string" &&
      typeof match.edrTries === "number" &&
      match.edrTries >= 0 &&
      typeof match.opponentTries === "number" &&
      match.opponentTries >= 0 &&
      typeof match.createdAt === "number",
  );
}

export function ScoreBoard() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [category, setCategory] = useState<Category>("U6");
  const [opponent, setOpponent] = useState("");
  const [date, setDate] = useState(todayInFrance);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed)) setMatches(parsed.filter(isMatch));
      }
    } catch {
      // The counter remains usable if local storage is unavailable or corrupted.
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(matches));
    } catch {
      // Scores continue to work for the current session.
    }
  }, [matches, ready]);

  const orderedMatches = useMemo(
    () => [...matches].sort((a, b) => b.date.localeCompare(a.date) || b.createdAt - a.createdAt),
    [matches],
  );

  function addMatch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanOpponent = opponent.trim();
    if (!cleanOpponent || !date) return;

    setMatches((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        date,
        category,
        opponent: cleanOpponent,
        edrTries: 0,
        opponentTries: 0,
        createdAt: Date.now(),
      },
    ]);
    setOpponent("");
  }

  function changeScore(id: string, side: TeamSide, amount: 1 | -1) {
    setMatches((current) =>
      current.map((match) => {
        if (match.id !== id) return match;
        const field = side === "edr" ? "edrTries" : "opponentTries";
        return { ...match, [field]: Math.max(0, match[field] + amount) };
      }),
    );
  }

  function removeMatch(match: Match) {
    if (!window.confirm(`Supprimer le match EDR Nord Toulousain – ${match.opponent} ?`)) return;
    setMatches((current) => current.filter((item) => item.id !== match.id));
  }

  return (
    <div className="min-h-screen bg-mist pb-16">
      <section className="bg-night px-4 py-10 text-white sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-start gap-6 sm:flex-row sm:items-center">
          <Logo />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.2em] text-red">Au bord du terrain</p>
            <h1 className="mt-2 text-4xl font-black sm:text-5xl">Compteur de scores</h1>
            <p className="mt-3 max-w-2xl text-lg text-white/80">
              Ajoutez les matchs de la journée et comptez chaque essai en un seul geste.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
        <form onSubmit={addMatch} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-card sm:p-7">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="text-3xl">🏉</span>
            <div>
              <h2 className="text-2xl font-black text-night">Ajouter un match</h2>
              <p className="text-sm text-slate-600">L’EDR Nord Toulousain est déjà renseignée.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <label className="font-bold text-night">
              Catégorie
              <select
                value={category}
                onChange={(event) => setCategory(event.target.value as Category)}
                className="mt-2 min-h-14 w-full rounded-2xl border-2 border-slate-200 bg-white px-4 text-lg font-bold outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
              >
                {CATEGORIES.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>

            <label className="font-bold text-night">
              Date
              <input
                type="date"
                required
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="mt-2 min-h-14 w-full rounded-2xl border-2 border-slate-200 px-4 text-lg font-bold outline-none transition focus:border-blue focus:ring-4 focus:ring-blue/10"
              />
            </label>

            <label className="font-bold text-night">
              Équipe adverse
              <input
                type="text"
                required
                maxLength={60}
                autoComplete="off"
                placeholder="Ex. Blagnac Rugby"
                value={opponent}
                onChange={(event) => setOpponent(event.target.value)}
                className="mt-2 min-h-14 w-full rounded-2xl border-2 border-slate-200 px-4 text-lg outline-none transition placeholder:text-slate-400 focus:border-blue focus:ring-4 focus:ring-blue/10"
              />
            </label>
          </div>

          <button type="submit" className="mt-6 flex min-h-14 w-full items-center justify-center rounded-2xl bg-red px-6 text-lg font-black text-white transition hover:bg-coral focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue sm:w-auto">
            + Ajouter le match
          </button>
        </form>

        <section className="mt-10" aria-labelledby="matches-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-black uppercase tracking-widest text-blue">La journée</p>
              <h2 id="matches-title" className="mt-1 text-3xl font-black text-night">Mes matchs</h2>
            </div>
            <p className="rounded-full bg-blue/10 px-4 py-2 text-sm font-bold text-blue">
              Sauvegarde automatique sur ce téléphone
            </p>
          </div>

          {ready && orderedMatches.length === 0 ? (
            <div className="mt-6 rounded-3xl border-2 border-dashed border-blue/30 bg-white p-8 text-center">
              <p className="text-4xl" aria-hidden="true">🏟️</p>
              <p className="mt-3 text-xl font-black text-night">Aucun match pour le moment</p>
              <p className="mt-2 text-slate-600">Ajoutez le premier adversaire avec le formulaire ci-dessus.</p>
            </div>
          ) : (
            <div className="mt-6 grid gap-6">
              {orderedMatches.map((match) => (
                <article key={match.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
                  <header className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-night px-5 py-4 text-white sm:px-7">
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-red px-4 py-2 text-lg font-black">{match.category}</span>
                      <p className="font-bold capitalize text-white/85">{formatDate(match.date)}</p>
                    </div>
                    <button type="button" onClick={() => removeMatch(match)} className="rounded-full px-3 py-2 text-sm font-bold text-white/70 transition hover:bg-white/10 hover:text-white">
                      Supprimer ce match
                    </button>
                  </header>

                  <div className="grid md:grid-cols-2">
                    <TeamCounter
                      name="EDR Nord Toulousain"
                      tries={match.edrTries}
                      accent="red"
                      onAdd={() => changeScore(match.id, "edr", 1)}
                      onCorrect={() => changeScore(match.id, "edr", -1)}
                    />
                    <TeamCounter
                      name={match.opponent}
                      tries={match.opponentTries}
                      accent="blue"
                      onAdd={() => changeScore(match.id, "opponent", 1)}
                      onCorrect={() => changeScore(match.id, "opponent", -1)}
                    />
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function TeamCounter({
  name,
  tries,
  accent,
  onAdd,
  onCorrect,
}: {
  name: string;
  tries: number;
  accent: "red" | "blue";
  onAdd: () => void;
  onCorrect: () => void;
}) {
  const buttonColor = accent === "red" ? "bg-red hover:bg-coral" : "bg-blue hover:bg-night";

  return (
    <div className="border-b border-slate-200 p-5 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 sm:p-7">
      <h3 className="min-h-14 text-center text-xl font-black text-night sm:text-2xl">{name}</h3>
      <p className={`mt-3 text-center text-7xl font-black ${accent === "red" ? "text-red" : "text-blue"}`} aria-live="polite">
        {tries}
      </p>
      <p className="mt-1 text-center text-sm font-bold uppercase tracking-widest text-slate-500">{triesLabel(tries)}</p>

      <button type="button" onClick={onAdd} className={`mt-6 flex min-h-20 w-full items-center justify-center rounded-2xl px-5 text-2xl font-black text-white shadow-lg transition active:scale-[0.98] ${buttonColor}`}>
        🏉 Essai +
      </button>
      <button type="button" onClick={onCorrect} disabled={tries === 0} className="mt-3 flex min-h-12 w-full items-center justify-center rounded-2xl border-2 border-slate-300 px-5 font-black text-slate-700 transition hover:border-night hover:text-night disabled:cursor-not-allowed disabled:opacity-35">
        − Corriger
      </button>
    </div>
  );
}
