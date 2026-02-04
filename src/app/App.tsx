import { RootLayout } from "../layout";
import {
  AtelierSection,
  ExperienceSection,
  HeroSection,
  MenuSection,
  ReservationSection,
} from "../sections";

export function App() {
  return (
    <RootLayout>
      <HeroSection />
      <ExperienceSection />
      <AtelierSection />
      <MenuSection />
      <ReservationSection />
    </RootLayout>
  );
}
