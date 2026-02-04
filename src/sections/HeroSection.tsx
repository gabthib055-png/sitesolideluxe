import { Button, Text } from "../components";
import { SectionShell } from "../layout";

export function HeroSection() {
  return (
    <SectionShell
      id="hero"
      eyebrow="Atelier Nocturne"
      title="A cinematic table for the curious."
    >
      <Text tone="muted">
        A high-end gastronomic experience where light, scent, and sound move in
        concert with each course.
      </Text>
      <div className="section-actions">
        <Button>Reserve a table</Button>
        <Button variant="ghost">Explore the journey</Button>
      </div>
    </SectionShell>
  );
}
