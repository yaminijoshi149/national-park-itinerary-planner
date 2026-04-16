import type { TripPlan } from "@/lib/types";

type TripPlanResultsProps = {
  plan: TripPlan;
};

export function TripPlanResults({ plan }: TripPlanResultsProps) {
  return (
    <section>
      <h2>Sample plan for {plan.park.fullName}</h2>
      <p>{plan.overview}</p>
      <ul>
        {plan.days.map((day) => (
          <li key={day.day}>
            <strong>
              Day {day.day}: {day.title}
            </strong>
            <p>{day.summary}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
