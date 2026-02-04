import { Text } from "../components";
import { SectionShell } from "../layout";

export function ExperienceSection() {
  return (
    <SectionShell
      id="experience"
      eyebrow="Signature Experience"
      title="Orchestrated courses in measured tempo."
      align="left"
    >
      <Text tone="muted">
        A guided narrative that aligns taste, texture, and temperature with a
        cinematic rhythm.
      </Text>
      <div className="section-grid">
        <Text>Seasonal sourcing with precise calibration.</Text>
        <Text>Lighting and soundscape adapt to each chapter.</Text>
        <Text>Pairings curated for clarity and depth.</Text>
      </div>
    </SectionShell>
  );
}
