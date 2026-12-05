<template>
  <section id="letter" class="relative overflow-hidden border-t border-ink/10 py-20 sm:py-24 lg:py-28" aria-labelledby="letter-title">
    <div class="pointer-events-none absolute -left-48 top-1/3 size-[28rem] rounded-full bg-royal/[0.055] blur-[110px]" aria-hidden="true" />

    <div class="container-wide relative">
      <div class="grid items-center gap-16 lg:grid-cols-12 lg:gap-16 xl:gap-24">
        <div class="lg:col-span-5">
          <div class="relative mx-auto max-w-[420px] lg:mx-0">
            <div class="pointer-events-none absolute -inset-5 rotate-3 rounded-[2.8rem] border border-royal/15" aria-hidden="true" />
            <div class="pointer-events-none absolute -inset-1 -rotate-1 rounded-[2.5rem] bg-royal/[0.06] blur-2xl" aria-hidden="true" />

            <figure class="relative -rotate-[2.5deg] rounded-[1.9rem] bg-cream p-3 shadow-[0_40px_100px_-45px_rgba(11,23,54,0.35)] sm:rounded-[2.2rem]">
              <div class="overflow-hidden rounded-[1.3rem] sm:rounded-[1.5rem]">
                <img
                  :src="'images/dad-portrait.webp'"
                  alt="Daddy standing in a white outfit, smiling at the camera"
                  class="aspect-[4/3] w-full object-cover object-[center_22%] sm:aspect-[4/5]"
                  width="685"
                  height="963"
                  loading="eager"
                  decoding="async"
                >
              </div>
              <figcaption class="flex items-end justify-between gap-3 px-2.5 pb-1 pt-4 text-ink sm:px-3">
                <span class="serif text-[1.65rem] leading-none sm:text-3xl">Our forever hero.</span>
                <span class="mb-0.5 text-right text-[12px] font-bold uppercase leading-relaxed tracking-[0.16em] text-ink/60 sm:text-[12px]">The man<br>himself</span>
              </figcaption>
            </figure>

            <span class="absolute -right-3 top-8 rotate-6 rounded-full bg-royal px-4 py-2.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-white shadow-xl sm:-right-5 sm:px-5" aria-hidden="true">
              Est. with love
            </span>
            <span class="absolute -bottom-5 -left-3 -rotate-6 rounded-full border border-ink/10 bg-white/90 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-ink/65 shadow-xl backdrop-blur-md sm:-left-5" aria-hidden="true">
              One of a kind
            </span>
          </div>
        </div>

        <div class="lg:col-span-7">
          <p class="eyebrow">
            <span class="size-1.5 rounded-full bg-royal" aria-hidden="true" />
            For the man who gives everything
          </p>

          <h2 id="letter-title" class="display mt-6 text-balance text-[clamp(2.65rem,5.2vw,5.1rem)] leading-[0.96] text-ink">
            You gave us roots.<br>
            <span class="serif text-royal">Then you gave us wings.</span>
          </h2>

          <div class="mt-7 max-w-2xl space-y-5 text-[17px] leading-7 text-ink/60 sm:text-[18px] sm:leading-8">
            <p>
              Everything we know about love, we learned from watching you. The way you show up, the way you keep going, and the way you make every single one of us feel seen.
            </p>
            <p>
              This little page is our way of saying what we don’t say enough: thank you, Daddy. For the big things, the quiet things, and everything in between.
            </p>
          </div>

          <blockquote class="mt-9 border-l border-royal/60 pl-5 sm:pl-6">
            <p class="max-w-xl font-serif text-[1.8rem] italic leading-[1.25] tracking-[-0.02em] text-ink sm:text-[2.25rem]">
              “Some fathers build houses. You built a home.”
            </p>
          </blockquote>

          <div class="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-ink/10 pt-7 sm:gap-6">
            <div>
              <span class="font-serif text-2xl italic text-royal sm:text-3xl">01</span>
              <p class="mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/65 sm:text-[13px]">Strength</p>
            </div>
            <div>
              <span class="font-serif text-2xl italic text-royal sm:text-3xl">02</span>
              <p class="mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/65 sm:text-[13px]">Patience</p>
            </div>
            <div>
              <span class="font-serif text-2xl italic text-royal sm:text-3xl">03</span>
              <p class="mt-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-ink/65 sm:text-[13px]">Guidance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
