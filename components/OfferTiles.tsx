import { Steps } from "./WhatWeDo.tsx";

/** Homepage "How we work": the four steps in one line each. */
export default function OfferTiles() {
  return (
    <section className="bg-white pt-26 pb-24">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-ink font-bold tracking-tight leading-none text-[clamp(34px,4.4vw,60px)]">
            How we work
          </h2>
          <a
            href="/how-we-work"
            className="font-semibold text-brand underline underline-offset-4 hover:text-ink"
          >
            More on how we work
          </a>
        </div>
        <div className="mt-14">
          <Steps />
        </div>
      </div>
    </section>
  );
}
