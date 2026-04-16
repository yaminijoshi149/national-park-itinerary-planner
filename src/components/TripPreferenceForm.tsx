import type { TripRequest } from "@/lib/types";

type TripPreferenceFormProps = {
  defaultRequest: TripRequest;
};

export function TripPreferenceForm({ defaultRequest }: TripPreferenceFormProps) {
  return (
    <section>
      <h2>Trip preferences</h2>
      <form>
        <label>
          Start date
          <input name="startDate" type="date" defaultValue={defaultRequest.startDate} />
        </label>
        <label>
          End date
          <input name="endDate" type="date" defaultValue={defaultRequest.endDate} />
        </label>
        <label>
          Travelers
          <input
            name="travelers"
            type="number"
            min="1"
            defaultValue={defaultRequest.travelers}
          />
        </label>
        <p>Budget: {defaultRequest.budget}</p>
        <p>Pace: {defaultRequest.pace}</p>
        <p>Interests: {defaultRequest.interests.join(", ")}</p>
      </form>
    </section>
  );
}
