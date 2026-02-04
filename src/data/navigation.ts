import type { NavItem } from "../types";

export const navigation: NavItem[] = [
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "atelier", label: "Atelier", href: "#atelier" },
  { id: "menu", label: "Menu", href: "#menu" },
  {
    id: "reservations",
    label: "Reservations",
    href: "#reservations",
    kind: "primary",
  },
];
