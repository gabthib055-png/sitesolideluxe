import { navigation } from "../../data/navigation";
import { classNames } from "../../utils/classNames";

export type NavBarProps = {
  className?: string;
};

export function NavBar({ className }: NavBarProps) {
  return (
    <nav className={classNames("nav", className)} aria-label="Primary">
      <div className="nav-logo">Atelier Nocturne</div>
      <div className="nav-links">
        {navigation.map((item) => (
          <a
            key={item.id}
            className={classNames(
              "nav-link",
              item.kind === "primary" && "nav-link-primary"
            )}
            href={item.href}
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
