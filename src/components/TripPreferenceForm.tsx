import type { TripRequest } from "@/lib/types";

const interestOptions = [
  "hiking",
  "photography",
  "wildlife",
  "scenic drives",
  "relaxing",
  "family-friendly",
] as const;

type TripPreferenceFormProps = {
  request: TripRequest;
  isLoading?: boolean;
  onRequestChange: (request: TripRequest) => void;
  onSubmit: () => void;
};

export function TripPreferenceForm({
  request,
  isLoading = false,
  onRequestChange,
  onSubmit,
}: TripPreferenceFormProps) {
  const updateRequest = <Key extends keyof TripRequest>(
    key: Key,
    value: TripRequest[Key],
  ) => {
    onRequestChange({ ...request, [key]: value });
  };

  const toggleInterest = (interest: string) => {
    const interests = request.interests.includes(interest)
      ? request.interests.filter((item) => item !== interest)
      : [...request.interests, interest];

    updateRequest("interests", interests);
  };

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <p className="text-sm font-medium text-emerald-700">Step 2</p>
        <h2 className="text-2xl font-semibold text-zinc-950">Set trip preferences</h2>
      </div>
      <form
        className="space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Number of days</span>
            <input
              name="numberOfDays"
              type="number"
              min="1"
              max="14"
              value={request.numberOfDays}
              onChange={(event) =>
                updateRequest("numberOfDays", Number(event.target.value))
              }
              className="mt-2 h-12 w-full rounded-lg border border-zinc-300 px-3 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Month or season</span>
            <input
              name="travelSeason"
              type="text"
              value={request.travelSeason}
              onChange={(event) => updateRequest("travelSeason", event.target.value)}
              placeholder="June, fall, spring break..."
              className="mt-2 h-12 w-full rounded-lg border border-zinc-300 px-3 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Budget</span>
            <select
              value={request.budget}
              onChange={(event) =>
                updateRequest("budget", event.target.value as TripRequest["budget"])
              }
              className="mt-2 h-12 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            >
              <option value="budget">Budget</option>
              <option value="moderate">Moderate</option>
              <option value="luxury">Luxury</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Travel pace</span>
            <select
              value={request.pace}
              onChange={(event) =>
                updateRequest("pace", event.target.value as TripRequest["pace"])
              }
              className="mt-2 h-12 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            >
              <option value="relaxed">Relaxed</option>
              <option value="balanced">Balanced</option>
              <option value="packed">Packed</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm font-medium text-zinc-700">Group type</span>
            <select
              value={request.groupType}
              onChange={(event) =>
                updateRequest("groupType", event.target.value as TripRequest["groupType"])
              }
              className="mt-2 h-12 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
            >
              <option value="solo">Solo</option>
              <option value="couple">Couple</option>
              <option value="family">Family</option>
              <option value="friends">Friends</option>
            </select>
          </label>
        </div>
        <fieldset className="space-y-3">
          <legend className="text-sm font-medium text-zinc-700">Interests</legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {interestOptions.map((interest) => {
              const isSelected = request.interests.includes(interest);

              return (
                <label
                  key={interest}
                  className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 text-sm font-medium transition ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-50 text-emerald-900"
                      : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleInterest(interest)}
                    className="h-4 w-4 accent-emerald-700"
                  />
                  {interest}
                </label>
              );
            })}
          </div>
        </fieldset>
        <button
          type="submit"
          disabled={isLoading}
          className="h-12 w-full rounded-lg bg-emerald-700 px-5 text-base font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {isLoading ? "Generating plan..." : "Generate itinerary"}
        </button>
      </form>
    </section>
  );
}
