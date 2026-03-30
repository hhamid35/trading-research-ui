import { useNavigate } from "react-router-dom";
import { useProviders } from "../../api/hooks";
import { useAuthStore } from "../../store/auth";

export default function TopBar() {
  const { data } = useProviders();
  const ready = Array.isArray(data) ? data.filter((p: any) => p.status === "configured").length : 0;
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="flex h-14 items-center justify-between border-b bg-background/80 px-6 backdrop-blur">
      <div className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">Local-first</div>
      <div className="flex items-center gap-4">
        <span className="text-xs text-muted-foreground">Providers: {ready}</span>
        {user && (
          <>
            <span className="text-xs text-muted-foreground">{user.email}</span>
            <button
              onClick={handleLogout}
              className="text-xs text-muted-foreground underline-offset-4 hover:underline"
            >
              Sign out
            </button>
          </>
        )}
      </div>
    </header>
  );
}
