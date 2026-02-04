import { Button, Text } from "../components";
import { SectionShell } from "../layout";

export function ReservationSection() {
  return (
    <SectionShell
      id="reservations"
      eyebrow="Private Tables"
      title="Tailored moments for intimate celebrations."
      align="center"
    >
      <Text tone="muted">
        Reserve a curated seating, private salon, or chef collaboration with a
        personalized tasting arc.
      </Text>
      <div className="section-actions">
        <Button>Request a reservation</Button>
        <Button variant="outline">Plan an event</Button>
      </div>
    </SectionShell>
  );
}
