import { useApp } from "@/context/AppContext";
import { Moon, Sun, Shield, Database } from "lucide-react";

export default function SettingsPage() {
  const { theme, toggleTheme, role, setRole } = useApp();

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Settings</h2>
      <div className="space-y-4 max-w-lg">
        <div className="glass-card p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {theme === "dark" ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-warning" />}
            <div>
              <p className="text-sm font-medium text-foreground">Theme</p>
              <p className="text-xs text-muted-foreground">Toggle dark/light mode</p>
            </div>
          </div>
          <button onClick={toggleTheme} className={`w-12 h-7 rounded-full relative transition-colors ${theme === "dark" ? "bg-primary" : "bg-secondary"}`}>
            <div className={`absolute top-1 h-5 w-5 rounded-full bg-primary-foreground transition-transform ${theme === "dark" ? "left-6" : "left-1"}`} />
          </button>
        </div>

        <div className="glass-card p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-5 w-5 text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">Role</p>
              <p className="text-xs text-muted-foreground">Switch between Admin and Viewer</p>
            </div>
          </div>
          <select value={role} onChange={e => setRole(e.target.value as "admin" | "viewer")} className="bg-secondary text-foreground text-sm px-3 py-2 rounded-xl focus:outline-none">
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>

        <div className="glass-card p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Database className="h-5 w-5 text-success" />
            <div>
              <p className="text-sm font-medium text-foreground">Data Persistence</p>
              <p className="text-xs text-muted-foreground">Data is saved to localStorage</p>
            </div>
          </div>
          <span className="text-xs text-success font-medium bg-success/10 px-3 py-1 rounded-lg">Active</span>
        </div>
      </div>
    </div>
  );
}
