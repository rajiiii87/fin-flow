import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

export function RecentTransactions() {
  const { transactions } = useApp();
  const recent = transactions.slice(0, 5);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5 mt-4">
      <h3 className="text-sm font-semibold text-foreground mb-4">Recent Transactions</h3>
      <div className="space-y-3">
        {recent.map(t => (
          <div key={t.id} className="flex items-center justify-between py-2 hover:bg-secondary/30 px-2 rounded-lg transition-colors">
            <div className="flex items-center gap-3">
              <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${t.type === "income" ? "bg-success/10" : "bg-destructive/10"}`}>
                {t.type === "income" ? <ArrowUpRight className="h-4 w-4 text-success" /> : <ArrowDownRight className="h-4 w-4 text-destructive" />}
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{t.description}</p>
                <p className="text-xs text-muted-foreground">{t.category}</p>
              </div>
            </div>
            <span className={`text-sm font-semibold ${t.type === "income" ? "text-success" : "text-foreground"}`}>
              {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
