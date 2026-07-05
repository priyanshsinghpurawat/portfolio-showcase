"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, ArrowUpRight } from "lucide-react";

const NAV = ["Shop", "Lookbook", "About"];

const PRODUCTS = [
  { name: "; time™ (off)", tag: "Tee", price: "$48", img: "/model-back.png" },
  { name: "Signature Cap", tag: "Headwear", price: "$36", img: "/cap.png" },
  { name: "Patch Crewneck", tag: "Fleece", price: "$92", img: "/sweatshirt.png" },
  { name: "Roll-Top Pack", tag: "Bags", price: "$120", img: "/backpack.png" },
];

export function SiteFrame() {
  const [bag, setBag] = useState(0);

  return (
    <div className="mx-auto max-w-[1400px] bg-surface text-brand">
      {/* top bar */}
      <header className="flex items-center justify-between border-b border-brand px-5 py-4 md:px-8">
        <div aria-label="Savana logo" className="flex items-center gap-1 text-2xl font-bold leading-none">
          <span>+</span>
          <span>+</span>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-semibold uppercase tracking-wide md:flex">
          {NAV.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className="transition-opacity hover:opacity-60">
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setBag((b) => b + 1)}
            className="text-sm font-semibold uppercase tracking-wide transition-opacity hover:opacity-60"
          >
            Bag ({bag})
          </button>
          <div className="flex items-center gap-1" aria-hidden>
            <span className="h-3 w-3 rounded-full bg-brand" />
            <span className="h-3 w-3 rounded-full border border-brand" />
            <span className="h-3 w-3 rounded-full bg-[#111]" />
          </div>
        </div>
      </header>

      {/* hero wordmark */}
      <section className="border-b border-brand px-5 py-6 md:px-8 md:py-8">
        <h1 className="text-[19vw] font-bold leading-[0.8] tracking-tighter text-balance md:text-[15vw]">
          SAVANA
          <sup className="align-super text-[2vw] md:text-[1.4vw]">®</sup>
        </h1>
      </section>

      {/* meta strip */}
      <section className="grid grid-cols-1 gap-6 border-b border-brand px-5 py-6 text-xs font-semibold uppercase tracking-wide md:grid-cols-4 md:px-8">
        <div>
          Savana
          <p className="mt-2 max-w-[16ch] font-normal normal-case tracking-normal text-muted">
            Spring drop 026. Built for the street, made to last.
          </p>
        </div>
        <div className="md:col-span-2">
          Why
          <p className="mt-2 max-w-[40ch] font-normal normal-case tracking-normal">
            Created by the Savana team, this store and signature collection celebrates our
            collective creativity and passion for apparel. Carefully designed, thoughtfully made.
          </p>
        </div>
        <div className="flex flex-col justify-between">
          <a href="#" className="flex items-center gap-1 hover:opacity-60">
            Visit Instagram <ArrowUpRight size={14} />
          </a>
          <div className="mt-4 flex flex-col gap-1">
            <span className="font-normal normal-case tracking-normal text-muted">© 2026</span>
            <a href="#" className="hover:opacity-60">Shipping &amp; Returns</a>
          </div>
        </div>
      </section>

      {/* product grid */}
      <section id="shop" className="grid grid-cols-2 lg:grid-cols-4">
        {PRODUCTS.map((p, i) => (
          <article
            key={p.name}
            className={`group relative border-brand ${i % 2 === 0 ? "border-r" : ""} ${
              i < 2 ? "border-b lg:border-b-0" : ""
            } lg:border-r lg:last:border-r-0`}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-[#dcd6cd]">
              <Image
                src={p.img || "/placeholder.svg"}
                alt={p.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
              <button
                onClick={() => setBag((b) => b + 1)}
                aria-label={`Add ${p.name} to bag`}
                className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-brand text-brand-foreground opacity-0 transition-opacity group-hover:opacity-100"
              >
                <Plus size={18} />
              </button>
            </div>
            <div className="flex items-center justify-between px-4 py-3 text-xs font-semibold uppercase tracking-wide">
              <div className="flex flex-col">
                <span>{p.name}</span>
                <span className="font-normal normal-case text-muted">{p.tag}</span>
              </div>
              <span>{p.price}</span>
            </div>
          </article>
        ))}
      </section>

      {/* newsletter / footer */}
      <section
        id="about"
        className="flex flex-col items-start justify-between gap-6 border-t border-brand bg-brand px-5 py-10 text-brand-foreground md:flex-row md:items-center md:px-8"
      >
        <h2 className="max-w-[16ch] text-3xl font-bold leading-tight tracking-tight text-balance md:text-5xl">
          Join the list. Get the drop first.
        </h2>
        <NewsletterForm />
      </section>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email) setDone(true);
      }}
      className="flex w-full max-w-md items-center gap-2 border-b border-brand-foreground pb-2"
    >
      {done ? (
        <p className="text-sm font-semibold uppercase tracking-wide">Thanks — you&apos;re on the list.</p>
      ) : (
        <>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full bg-transparent text-sm text-brand-foreground placeholder:text-brand-foreground/60 focus:outline-none"
          />
          <button
            type="submit"
            className="flex items-center gap-1 whitespace-nowrap text-sm font-semibold uppercase tracking-wide hover:opacity-70"
          >
            Subscribe <ArrowUpRight size={14} />
          </button>
        </>
      )}
    </form>
  );
}
