import { Text } from "../components";
import { SectionShell } from "../layout";

export function AtelierSection() {
  return (
    <SectionShell
      id="atelier"
      eyebrow="The Atelier"
      title="Craft in full view with calm precision."
      align="right"
    >
      <Text tone="muted">
        An open kitchen studio designed for quiet mastery, where every gesture
        is deliberate and visible.
      </Text>
      <div className="section-grid">
        <Text>Chef's table with curated sightlines.</Text>
        <Text>Hands-on finishing rituals at the plate.</Text>
        <Text>Materials chosen for acoustic warmth.</Text>
      </div>
    </SectionShell>
  );
}
