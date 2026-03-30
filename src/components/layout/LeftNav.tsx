import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

export default function LeftNav() {
  return (
    <aside className="flex h-full flex-col border-r bg-card/80 p-4 backdrop-blur">
      <div className="mb-6 mt-2 px-2 text-lg font-semibold tracking-tight">Research Platform</div>
      <nav className="flex flex-col gap-1 text-sm">
        {[
          ["Dashboard", "/"],
          ["Chat", "/chat"],
          ["Sources", "/sources"],
          ["Hypotheses", "/hypotheses"],
          ["Experiments", "/experiments"],
          ["Runs", "/runs"],
          ["Strategies", "/strategies"],
          ["Live", "/live"],
          ["Settings", "/settings"],
        ].map(([label, to]) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
