import { Section } from "./Section";

import type {
  ArchitectureResponse,
} from "../../types/diagram";

interface SidePanelProps {
  data: ArchitectureResponse | null;
}

export function SidePanel({
  data,
}: SidePanelProps) {
  return (
    <div className="side-panel">
      <Section
        title="Components"
        items={data?.components}
      />

      <Section
        title="Databases"
        items={data?.databases}
      />

      <Section
        title="Caching"
        items={data?.caching}
      />

      <Section
        title="Bottlenecks"
        items={data?.scaling_bottlenecks}
      />
      <Section title="Traffic" items={data?.traffic_estimation} />
      <Section title="Scaling" items={data?.scaling_strategy} />
    </div>
  );
}