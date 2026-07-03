import { personal } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="section-container flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {personal.name}. All rights reserved.
        </p>
        
      </div>
    </footer>
  );
}
