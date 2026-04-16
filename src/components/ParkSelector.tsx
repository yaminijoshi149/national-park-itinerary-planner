import type { Park } from "@/lib/types";

type ParkSelectorProps = {
  parks: Park[];
  selectedParkCode?: string;
};

export function ParkSelector({ parks, selectedParkCode }: ParkSelectorProps) {
  return (
    <section>
      <h2>Choose a park</h2>
      <select name="parkCode" defaultValue={selectedParkCode ?? parks[0]?.code}>
        {parks.map((park) => (
          <option key={park.code} value={park.code}>
            {park.fullName}
          </option>
        ))}
      </select>
    </section>
  );
}
