import { useState } from "react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { Eye } from "lucide-react";

export default function Notifications() {
  const { notifications, markNotificationRead } = useApp();
  const [tab, setTab] = useState<"all" | "read" | "unread">("all");

  const filtered = notifications.filter(n => tab === "all" ? true : tab === "read" ? n.read : !n.read);
  const tabs = ["all", "read", "unread"] as const;

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Notifications</h2>
      <div className="flex gap-1 bg-secondary rounded-xl p-1 mb-6 w-fit">
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} className={`px-4 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${tab === t ? "gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{t}</button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((n, i) => (
          <motion.div key={n.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className={`glass-card p-4 flex items-start gap-4 hover:bg-secondary/30 transition-colors ${!n.read ? "border-l-2 border-l-primary" : ""}`}>
            <span className="text-2xl">{n.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">{n.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{n.description}</p>
              <p className="text-[10px] text-muted-foreground mt-1">{new Date(n.timestamp).toLocaleString()}</p>
            </div>
            {!n.read && (
              <button onClick={() => markNotificationRead(n.id)} className="shrink-0 p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                <Eye className="h-4 w-4" />
              </button>
            )}
          </motion.div>
        ))}
        {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">No notifications</p>}
      </div>
    </div>
  );
}
