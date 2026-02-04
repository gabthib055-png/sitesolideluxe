import { Text } from "../components";
import { SectionShell } from "../layout";

export function MenuSection() {
  return (
    <SectionShell
      id="menu"
      eyebrow="Seasonal Narrative"
      title="Tasting arcs designed as chapters."
      align="left"
    >
      <Text tone="muted">
        The menu evolves like a story, with each course introducing a new
        texture, aroma, and visual beat.
      </Text>
      <div className="section-grid">
        <Text>Opening: luminous, crisp, and aromatic.</Text>
        <Text>Middle: layered depth and slow-building warmth.</Text>
        <Text>Finale: refined sweetness with clean clarity.</Text>
      </div>
    </SectionShell>
  );
}
