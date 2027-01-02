"use client";

import { useEffect, useState } from "react";

/**
 * CLARÉVA — The Sunset Aperitivo
 * Founding-batch reservation page. No payment is taken on this site;
 * reservations happen over WhatsApp. Price A/B (€34 / €48) is assigned
 * once per visitor and stored in localStorage; the WhatsApp prefilled
 * message carries the price the visitor saw.
 */

const WHATSAPP_NUMBER = "8617360036682";

const BOTANICALS = [
  {
    name: "Menton lemon peel",
    origin: "Menton, Côte d'Azur",
    role: "Bright citrus oils — the first aroma when the glass is raised.",
    substance: "Limonene-rich peel oils",
  },
  {
    name: "Blood orange",
    origin: "Sicily / Mediterranean groves",
    role: "Bitter-sweet depth and the sunset colour in the glass.",
    substance: "Anthocyanins, natural fruit acids",
  },
  {
    name: "Rosemary",
    origin: "Provence hillsides",
    role: "Piney, resinous backbone — unmistakably Mediterranean.",
    substance: "Rosmarinic acid, carnosic acid",
  },
  {
    name: "Thyme",
    origin: "Provence garrigue",
    role: "Warm herbal middle note between citrus and bitterness.",
    substance: "Thymol (trace, culinary level)",
  },
  {
    name: "Olive leaf",
    origin: "Côte d'Azur olive groves",
    role: "Green, slightly saline length — like air off the water.",
    substance: "Oleuropein",
  },
  {
    name: "Gentian root",
    origin: "Alpine pastures",
    role: "The clean, dry bitterness that makes it an aperitivo, not a soft drink.",
    substance: "Amarogentin — among the most bitter natural compounds known",
  },
  {
    name: "Sea salt",
    origin: "Mediterranean sea salt",
    role: "A pinch only: lifts every other flavour, finishes dry.",
    substance: "Sodium chloride (trace)",
  },
  {
    name: "Lavender",
    origin: "Provence",
    role: "A whisper in the background. Never the headline.",
    substance: "Linalool (trace)",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Botanicals, sourced by name",
    body: "Every plant is bought from a named growing region — Menton for lemon peel, Provence for herbs, alpine pastures for gentian root. The batch card lists where each ingredient came from and when it was harvested.",
  },
  {
    step: "02",
    title: "Infusion & blending",
    body: "Botanicals are infused and blended in small lots so the bitterness stays dry and structured, the way a classic aperitivo should taste — without alcohol doing the work.",
  },
  {
    step: "03",
    title: "Bottling on the Côte d'Azur",
    body: "The founding batch will be bottled by a beverage producer in the Côte d'Azur region of France (producer being finalised — we will publish the town and bottling date on the batch card before any bottle ships).",
  },
  {
    step: "04",
    title: "Numbered batch, open record",
    body: "Each batch is numbered. Scan the card in your case to see harvest dates, infusion dates, bottling date and the full ingredient list for that exact batch. Nothing hidden, nothing vague.",
  },
  {
    step: "05",
    title: "Delivered where the sun sets",
    body: "First delivery area: Monaco, Antibes, Cannes and the marinas between — to yachts, villas and hotel bars. Ambient-stable, no cold chain, cellar it like a fine bottle.",
  },
];

export default function Home() {
  const [price, setPrice] = useState<number | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("azur_price_group");
      if (saved === "34" || saved === "48") {
        setPrice(Number(saved));
      } else {
        const assigned = Math.random() < 0.5 ? 34 : 48;
        window.localStorage.setItem("azur_price_group", String(assigned));
        setPrice(assigned);
      }
    } catch {
      setPrice(48);
    }
  }, []);

  const waLink = (topic: string) => {
    const priceText = price ? ` (€${price}/700ml founding batch)` : "";
    const text =
      topic === "gift"
        ? `Hi, I'm interested in the CLARÉVA three-bottle gift case with engraved yacht name. Please tell me the price and how to reserve.`
        : `Hi, I'm interested in CLARÉVA alcohol-free aperitivo${priceText}. Please tell me how to reserve.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="relative overflow-hidden">
      {/* ---------- Header ---------- */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <span className="font-serif text-xl font-semibold tracking-[0.22em] text-gold-100 sm:text-2xl">
            CLARÉVA
          </span>
          <a
            href={waLink("reserve")}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-gold-400/40 px-4 py-2 text-xs font-semibold tracking-wide text-gold-100 transition hover:bg-gold-400/10"
          >
            Reserve on WhatsApp
          </a>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section
        className="relative px-5 pb-20 pt-32 sm:pt-40"
        style={{
          background:
            "linear-gradient(180deg,#0a1626 0%,#12263f 34%,#3d3550 58%,#8a4b3a 80%,#c97b4a 100%)",
        }}
      >
        <div className="mx-auto max-w-3xl text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/clareva-logo.svg"
            alt="CLARÉVA — Côte d'Azur"
            className="mx-auto mb-10 w-52 rounded-3xl shadow-2xl ring-1 ring-white/20 sm:w-60"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gold-200/80">
            Côte d&rsquo;Azur · Alcohol-Free
          </p>
          <h1 className="mt-5 font-serif text-5xl font-semibold leading-tight text-gold-100 sm:text-6xl">
            The Sunset Aperitivo
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gold-100/80 sm:text-lg">
            One glass at golden hour, for everyone on board — the skipper,
            the guest who doesn&rsquo;t drink, the one rising at dawn.
            Dry, bitter, botanical. No alcohol, no explanations.
          </p>

          {/* Bottle */}
          <div className="mx-auto mt-12 flex justify-center" aria-hidden="true">
            <div className="relative">
              <div className="mx-auto h-10 w-7 rounded-t-md bg-[#1c2f47]" />
              <div className="mx-auto h-6 w-16 rounded-t-[2rem] bg-gradient-to-b from-[#27405e] to-[#7a3b2e]" />
              <div
                className="flex h-72 w-36 flex-col items-center justify-center rounded-b-3xl rounded-t-lg px-3 shadow-2xl"
                style={{
                  background:
                    "linear-gradient(180deg,#a34a30 0%,#7e3524 55%,#5c2718 100%)",
                }}
              >
                <span className="font-serif text-lg font-semibold tracking-[0.14em] text-gold-100">
                  CLARÉVA
                </span>
                <span className="mt-2 text-[10px] uppercase tracking-[0.25em] text-gold-100/70">
                  Sunset Aperitivo
                </span>
                <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-gold-100/50">
                  0.0% · 700ml
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <p className="text-sm uppercase tracking-[0.3em] text-gold-200/70">
              Founding batch · 700ml
            </p>
            <p className="mt-2 font-serif text-5xl font-semibold text-gold-100">
              {price ? `€${price}` : "—"}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gold-100/70">
              First batch in preparation. Limited numbered bottles.
              No payment now — reserve on WhatsApp and we confirm
              availability before anything is charged.
            </p>
            <a
              href={waLink("reserve")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-7"
            >
              Reserve via WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- The ritual ---------- */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-4xl font-semibold text-gold-100">
            The ritual, kept
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-gold-100/75">
            Pour one part CLARÉVA over ice, add three parts sparkling water,
            finish with a strip of lemon peel. Bitter first, citrus bright,
            a saline herbal finish — built to sit beside the wine list,
            not apologise to it.
          </p>
          <div className="mt-10 grid gap-4 text-left sm:grid-cols-3">
            {[
              ["Dry, not sweet", "Gentian bitterness up front. Low sugar, clean finish."],
              ["For the whole boat", "0.0% alcohol. Skipper, crew and guests raise the same glass."],
              ["Cellar-stable", "Ambient storage, long shelf life. No cold chain, no fuss."],
            ].map(([t, b]) => (
              <div key={t} className="card p-5">
                <h3 className="font-serif text-xl font-semibold text-gold-200">{t}</h3>
                <p className="mt-2 text-sm leading-6 text-gold-100/70">{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Full transparency ---------- */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.4em] text-gold-300/80">
            Full transparency
          </p>
          <h2 className="mt-4 text-center font-serif text-4xl font-semibold text-gold-100">
            Every step, shown
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center leading-7 text-gold-100/75">
            You should know exactly what is in your glass, where it grew,
            who bottled it and when. So we publish the whole process —
            sourcing, production, substances — for every batch.
          </p>

          <div className="mt-12 space-y-0">
            {PROCESS.map((p, i) => (
              <div
                key={p.step}
                className={`flex gap-5 py-7 ${i > 0 ? "border-t border-white/5" : ""}`}
              >
                <span className="font-serif text-3xl font-semibold text-gold-400/80">
                  {p.step}
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-gold-100">
                    {p.title}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-7 text-gold-100/70">{p.body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Sample batch card */}
          <div className="glass mt-10 rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-2xl font-semibold text-gold-100">
                Batch card
              </h3>
              <span className="rounded-full border border-gold-400/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-gold-200">
                Sample — founding batch in preparation
              </span>
            </div>
            <dl className="mt-6 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {[
                ["Batch", "No. 001 — founding batch (numbered bottles)"],
                ["Bottled", "Date published here before shipping"],
                ["Bottling place", "Côte d'Azur region, France (producer being finalised)"],
                ["Lemon peel", "Menton — harvest window on final card"],
                ["Herbs", "Provence — harvest window on final card"],
                ["Alcohol", "0.0%"],
                ["Sugar", "Low — exact g/100ml on final label"],
                ["Serve", "1 : 3 with sparkling water, ice, lemon peel"],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col">
                  <dt className="text-xs uppercase tracking-widest text-gold-300/70">{k}</dt>
                  <dd className="mt-1 text-gold-100/85">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs leading-5 text-gold-100/50">
              This card is a sample of the format. Real harvest and bottling
              dates are printed only when they are true — never invented
              for marketing.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Ingredients & substances ---------- */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-serif text-4xl font-semibold text-gold-100">
            What&rsquo;s inside, and why
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-center leading-7 text-gold-100/75">
            Eight botanicals, each with a job. Below is what each one
            contributes and the natural substances behind it — facts,
            not health promises.
          </p>
          <div className="mt-12 overflow-hidden rounded-3xl border border-white/5">
            {BOTANICALS.map((b, i) => (
              <div
                key={b.name}
                className={`grid gap-2 p-5 sm:grid-cols-[1fr_1.4fr] sm:gap-6 ${
                  i % 2 ? "bg-white/[0.02]" : ""
                }`}
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-gold-100">{b.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-widest text-gold-300/70">
                    {b.origin}
                  </p>
                </div>
                <div>
                  <p className="leading-6 text-gold-100/75">{b.role}</p>
                  <p className="mt-1 text-sm text-gold-100/50">
                    Key natural substance: {b.substance}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-6 text-gold-100/55">
            Alcohol-free (0.0%) and low in sugar, so the glass fits an
            evening that still has a morning after it. Final nutrition
            values are printed on the label of each batch.
          </p>
        </div>
      </section>

      {/* ---------- Gift case ---------- */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-3xl">
          <div
            className="rounded-3xl p-8 text-center sm:p-12"
            style={{
              background:
                "linear-gradient(160deg,#12263f 0%,#1d2c44 55%,#4a2f33 100%)",
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gold-200/80">
              The gift case
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-gold-100">
              Three bottles, your yacht&rsquo;s name engraved
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-gold-100/75">
              A presentation case of three founding-batch bottles, the
              vessel name engraved on the case. Made to hand over at the
              dock, not to ship in a brown box.
            </p>
            <p className="mt-6 font-serif text-2xl text-gold-200">Price on request</p>
            <a
              href={waLink("gift")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold mt-7"
            >
              Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Reserve ---------- */}
      <section className="px-5 pb-24 pt-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-semibold text-gold-100">
            Reserve the founding batch
          </h2>
          <p className="mx-auto mt-5 leading-7 text-gold-100/75">
            Tell us how many bottles, and where your boat will be —
            Monaco, Antibes, Cannes or further along the coast.
            We confirm availability first; payment only when your
            bottles are real and numbered.
          </p>
          <p className="mt-6 font-serif text-4xl font-semibold text-gold-100">
            {price ? `€${price}` : "—"}
            <span className="ml-2 text-base font-normal text-gold-100/60">/ 700ml</span>
          </p>
          <a
            href={waLink("reserve")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-7"
          >
            Reserve via WhatsApp
          </a>
          <p className="mt-4 text-sm text-gold-100/55">
            WhatsApp +86 173 6003 6682 · replies in English
          </p>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-white/5 px-5 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
          <span className="font-serif text-xl font-semibold tracking-[0.22em] text-gold-100">
            CLARÉVA
          </span>
          <p className="max-w-md text-sm leading-6 text-gold-100/50">
            An alcohol-free aperitivo from the Côte d&rsquo;Azur.
            Founding batch in preparation — every ingredient and every
            date published, batch by batch.
          </p>
          <p className="text-xs text-gold-100/35">
            © {new Date().getFullYear()} CLARÉVA · xmstores.com
          </p>
        </div>
      </footer>
    </div>
  );
}
