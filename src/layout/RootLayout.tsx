import type { ReactNode } from "react";
import { NavBar } from "../components";
import { classNames } from "../utils/classNames";

export type RootLayoutProps = {
  children: ReactNode;
  className?: string;
};

export function RootLayout({ children, className }: RootLayoutProps) {
  return (
    <div className={classNames("app-shell", className)}>
      <header className="app-header">
        <NavBar />
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <div className="app-footer-inner">
          Atelier Nocturne - Future tasting house
        </div>
      </footer>
    </div>
  );
}
