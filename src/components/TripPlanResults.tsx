import type { TripPlan } from "@/lib/types";

type TripPlanResultsProps = {
  plan: TripPlan;
};

export function TripPlanResults({ plan }: TripPlanResultsProps) {
  return (
    <section className="space-y-6 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm md:p-6">
      <div className="flex flex-col gap-3 border-b border-zinc-200 pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-emerald-700">Generated plan</p>
          <h2 className="text-3xl font-semibold text-zinc-950">{plan.park.fullName}</h2>
        </div>
        <p className="rounded-lg bg-zinc-100 px-3 py-2 text-sm font-medium text-zinc-700">
          {plan.request.numberOfDays} days · {plan.request.pace} · {plan.request.budget}
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
        <article className="space-y-3">
          <h3 className="text-xl font-semibold text-zinc-950">Overview</h3>
          <p className="leading-7 text-zinc-600">{plan.overview}</p>
        </article>
        <article className="rounded-lg border border-sky-200 bg-sky-50 p-4">
          <h3 className="text-lg font-semibold text-zinc-950">Best time to visit</h3>
          <p className="mt-2 text-sm leading-6 text-zinc-700">{plan.bestTimeToVisit}</p>
        </article>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-zinc-950">Recommended activities</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {plan.recommendedActivities.map((activity) => (
            <article
              key={`${activity.category}-${activity.title}`}
              className="rounded-lg border border-zinc-200 bg-zinc-50 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="font-semibold text-zinc-950">{activity.title}</h4>
                <span className="rounded-lg bg-white px-2 py-1 text-xs font-medium text-zinc-600">
                  {activity.durationHours}h
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{activity.description}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-normal text-emerald-700">
                {activity.difficulty}
              </p>
            </article>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-zinc-950">Budget breakdown</h3>
        <dl className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.entries(plan.budget).map(([label, value]) => (
            <div key={label} className="rounded-lg border border-zinc-200 bg-zinc-50 p-4">
              <dt className="text-xs font-semibold uppercase tracking-normal text-zinc-500">
                {label.replace(/([A-Z])/g, " $1")}
              </dt>
              <dd className="mt-2 text-sm font-semibold text-zinc-950">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-zinc-950">Day-by-day itinerary</h3>
        <div className="mt-3 space-y-3">
          {plan.days.map((day) => (
            <article key={day.day} className="rounded-lg border border-zinc-200 p-4">
              <p className="text-sm font-semibold text-emerald-700">Day {day.day}</p>
              <h4 className="mt-1 text-lg font-semibold text-zinc-950">{day.title}</h4>
              <p className="mt-2 leading-7 text-zinc-600">{day.summary}</p>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700">
                {day.activities.map((activity) => (
                  <li key={`${day.day}-${activity.title}`} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                    <span>{activity.title}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xl font-semibold text-zinc-950">Practical travel tips</h3>
        <ul className="mt-3 grid gap-2 text-sm leading-6 text-zinc-700 md:grid-cols-2">
          {plan.travelTips.map((tip) => (
            <li key={tip} className="rounded-lg border border-zinc-200 bg-white p-3">
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
