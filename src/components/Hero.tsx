import type { Park } from "@/lib/types";

type HeroProps = {
  featuredPark: Park;
};

export function Hero({ featuredPark }: HeroProps) {
  return (
    <section className="grid min-h-[520px] overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm md:grid-cols-[1.05fr_0.95fr]">
      <div className="flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-12">
        <p className="text-sm font-semibold uppercase tracking-normal text-emerald-700">
          Itinerary Planner
        </p>
        <div className="space-y-4">
          <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-zinc-950 sm:text-5xl">
            Personalized U.S. National Park trip plans in a few clicks.
          </h1>
          <p className="max-w-xl text-lg leading-8 text-zinc-600">
            Choose a park, tune the trip style, and generate a practical day-by-day plan
            using local fallback data while the real integrations stay offline.
          </p>
        </div>
        <div className="grid gap-3 text-sm text-zinc-700 sm:grid-cols-3">
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <strong className="block text-zinc-950">Local data</strong>
            Five classic parks ready to explore.
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <strong className="block text-zinc-950">No API calls</strong>
            Mock plans only for this MVP.
          </div>
          <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
            <strong className="block text-zinc-950">Trip focused</strong>
            Days, pace, budget, and interests.
          </div>
        </div>
      </div>
      <div className="relative min-h-[320px] bg-zinc-200">
        {featuredPark.imageUrl ? (
          <img
            src={featuredPark.imageUrl}
            alt={`${featuredPark.fullName} landscape`}
            className="h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-6 text-white">
          <p className="text-sm font-medium text-white/80">Featured fallback park</p>
          <h2 className="mt-1 text-2xl font-semibold">{featuredPark.fullName}</h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/85">
            {featuredPark.description}
          </p>
        </div>
      </div>
    </section>
  );
}
