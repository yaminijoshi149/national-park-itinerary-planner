import type { Park } from "@/lib/types";

type ParkSelectorProps = {
  parks: Park[];
  selectedParkCode: string;
  onParkChange: (parkCode: string) => void;
};

export function ParkSelector({
  parks,
  selectedParkCode,
  onParkChange,
}: ParkSelectorProps) {
  const selectedPark = parks.find((park) => park.code === selectedParkCode) ?? parks[0];

  return (
    <section className="space-y-4 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm font-medium text-emerald-700">Step 1</p>
        <h2 className="text-2xl font-semibold text-zinc-950">Choose a park</h2>
      </div>
      <label className="block">
        <span className="text-sm font-medium text-zinc-700">National park</span>
        <select
          name="parkCode"
          value={selectedParkCode}
          onChange={(event) => onParkChange(event.target.value)}
          className="mt-2 h-12 w-full rounded-lg border border-zinc-300 bg-white px-3 text-base text-zinc-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200"
        >
          {parks.map((park) => (
            <option key={park.code} value={park.code}>
              {park.fullName}
            </option>
          ))}
        </select>
      </label>
      {selectedPark ? (
        <article className="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50">
          {selectedPark.imageUrl ? (
            <img
              src={selectedPark.imageUrl}
              alt={`${selectedPark.fullName} preview`}
              className="h-44 w-full object-cover"
            />
          ) : null}
          <div className="space-y-2 p-4">
            <h3 className="font-semibold text-zinc-950">{selectedPark.fullName}</h3>
            <p className="text-sm leading-6 text-zinc-600">{selectedPark.description}</p>
            <p className="text-xs font-semibold uppercase tracking-normal text-zinc-500">
              {selectedPark.states.join(" / ")}
            </p>
          </div>
        </article>
      ) : null}
    </section>
  );
}
