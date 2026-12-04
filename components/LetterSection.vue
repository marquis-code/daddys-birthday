<template>
  <section id="letter" class="relative overflow-hidden py-24 sm:py-28 lg:py-36" aria-labelledby="letter-title">
    <div class="pointer-events-none absolute -left-48 top-1/3 size-[28rem] rounded-full bg-lime/[0.055] blur-[110px]" aria-hidden="true" />

    <div class="container-wide relative">
      <div class="grid items-center gap-16 lg:grid-cols-12 lg:gap-16 xl:gap-24">
        <div class="reveal lg:col-span-5" data-reveal>
          <div class="relative mx-auto max-w-[420px] lg:mx-0">
            <div class="pointer-events-none absolute -inset-5 rotate-3 rounded-[2.8rem] border border-lime/15" aria-hidden="true" />
            <div class="pointer-events-none absolute -inset-1 -rotate-1 rounded-[2.5rem] bg-lime/[0.06] blur-2xl" aria-hidden="true" />

            <figure class="relative -rotate-[2.5deg] rounded-[1.9rem] bg-cream p-3 shadow-[0_40px_100px_-32px_rgba(0,0,0,0.9)] sm:rounded-[2.2rem]">
              <div class="overflow-hidden rounded-[1.3rem] sm:rounded-[1.5rem]">
                <img
                  :src="'images/dad-portrait.jpg'"
                  alt="Daddy standing in a white outfit, smiling at the camera"
                  class="aspect-[4/5] w-full object-cover object-[center_22%]"
                  width="685"
                  height="963"
                  loading="lazy"
                  decoding="async"
                >
              </div>
              <figcaption class="flex items-end justify-between gap-3 px-2.5 pb-1 pt-4 text-ink sm:px-3">
                <span class="serif text-[1.65rem] leading-none sm:text-3xl">Our forever hero.</span>
                <span class="mb-0.5 text-right text-[8px] font-bold uppercase leading-relaxed tracking-[0.16em] text-ink/45 sm:text-[9px]">The man<br>himself</span>
              </figcaption>
            </figure>

            <span class="absolute -right-3 top-8 rotate-6 rounded-full bg-lime px-4 py-2.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-ink shadow-xl sm:-right-5 sm:px-5" aria-hidden="true">
              Est. with love
            </span>
            <span class="absolute -bottom-5 -left-3 -rotate-6 rounded-full border border-white/10 bg-ink-soft/95 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-white/55 shadow-xl backdrop-blur-md sm:-left-5" aria-hidden="true">
              One of a kind
            </span>
          </div>
        </div>

        <div class="lg:col-span-7">
          <p class="eyebrow reveal" data-reveal>
            <span class="size-1.5 rounded-full bg-lime" aria-hidden="true" />
            For the man who gives everything
          </p>

          <h2 id="letter-title" class="display reveal mt-6 text-balance text-[clamp(2.65rem,5.2vw,5.1rem)] leading-[0.96] text-white" data-reveal style="--reveal-delay: 80ms">
            You gave us roots.<br>
            <span class="serif text-lime">Then you gave us wings.</span>
          </h2>

          <div class="reveal mt-7 max-w-2xl space-y-5 text-[15px] leading-7 text-white/55 sm:text-base sm:leading-8" data-reveal style="--reveal-delay: 150ms">
            <p>
              Everything we know about love, we learned from watching you. The way you show up, the way you keep going, and the way you make every single one of us feel seen.
            </p>
            <p>
              This little page is our way of saying what we don’t say enough: thank you, Daddy. For the big things, the quiet things, and everything in between.
            </p>
          </div>

          <blockquote class="reveal mt-9 border-l border-lime/60 pl-5 sm:pl-6" data-reveal style="--reveal-delay: 220ms">
            <p class="max-w-xl font-serif text-[1.6rem] italic leading-[1.2] tracking-[-0.02em] text-cream sm:text-[2rem]">
              “Some fathers build houses. You built a home.”
            </p>
          </blockquote>

          <div class="reveal mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-white/10 pt-7 sm:gap-6" data-reveal style="--reveal-delay: 290ms">
            <div>
              <span class="font-serif text-2xl italic text-lime sm:text-3xl">01</span>
              <p class="mt-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/45 sm:text-[11px]">Strength</p>
            </div>
            <div>
              <span class="font-serif text-2xl italic text-lime sm:text-3xl">02</span>
              <p class="mt-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/45 sm:text-[11px]">Patience</p>
            </div>
            <div>
              <span class="font-serif text-2xl italic text-lime sm:text-3xl">03</span>
              <p class="mt-2 text-[10px] font-semibold uppercase tracking-[0.17em] text-white/45 sm:text-[11px]">Guidance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
