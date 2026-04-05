import { motion } from "framer-motion";
import { Target } from "lucide-react";

export function SavingsGoal() {
  const goal = 10000;
  const current = 7200;
  const percent = (current / goal) * 100;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5 mt-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-foreground">Savings Goal</h3>
        <Target className="h-4 w-4 text-primary" />
      </div>
      <div className="flex items-end justify-between mb-2">
        <span className="text-2xl font-bold text-foreground">${current.toLocaleString()}</span>
        <span className="text-sm text-muted-foreground">of ${goal.toLocaleString()}</span>
      </div>
      <div className="w-full h-3 rounded-full bg-secondary overflow-hidden">
        <motion.div
          className="h-full rounded-full gradient-primary"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
        />
      </div>
      <p className="text-xs text-muted-foreground mt-2">{percent.toFixed(0)}% achieved</p>
    </motion.div>
  );
}
