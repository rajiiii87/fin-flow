import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { ShoppingBag, Utensils, Plane, Receipt, Tv, Heart, type LucideIcon } from "lucide-react";

const COLORS = ["hsl(217, 91%, 60%)", "hsl(262, 83%, 58%)", "hsl(142, 71%, 45%)", "hsl(38, 92%, 50%)", "hsl(340, 82%, 52%)", "hsl(190, 90%, 50%)"];
const ICONS: Record<string, LucideIcon> = { Food: Utensils, Travel: Plane, Shopping: ShoppingBag, Bills: Receipt, Entertainment: Tv, Health: Heart };

export default function Expenses() {
  const { transactions } = useApp();
  const expenses = transactions.filter(t => t.type === "expense");
  const total = expenses.reduce((s, t) => s + t.amount, 0);

  const byCategory: Record<string, number> = {};
  expenses.forEach(t => { byCategory[t.category] = (byCategory[t.category] || 0) + t.amount; });

  const chartData = Object.entries(byCategory).map(([name, value]) => ({ name, value }));

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Expenses</h2>

      <div className="glass-card p-5 mb-4">
        <p className="text-sm text-muted-foreground">Total Expenses</p>
        <p className="text-3xl font-bold text-foreground">${total.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" innerRadius={65} outerRadius={100} paddingAngle={3} dataKey="value">
                {chartData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(223, 40%, 10%)", border: "1px solid hsl(223, 30%, 18%)", borderRadius: "12px", color: "hsl(210, 40%, 98%)" }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="space-y-3">
          {Object.entries(byCategory).sort((a, b) => b[1] - a[1]).map(([cat, amount], i) => {
            const Icon = ICONS[cat] || Receipt;
            const pct = total > 0 ? (amount / total * 100).toFixed(1) : "0";
            return (
              <motion.div key={cat} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 flex items-center gap-4 hover:bg-secondary/30 transition-colors">
                <div className="h-10 w-10 rounded-xl flex items-center justify-center" style={{ background: `${COLORS[i % COLORS.length]}20` }}>
                  <Icon className="h-5 w-5" style={{ color: COLORS[i % COLORS.length] }} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{cat}</p>
                    <p className="text-sm font-semibold text-foreground">${amount.toFixed(2)}</p>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-secondary mt-2 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${pct}%`, background: COLORS[i % COLORS.length] }} />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-1">{pct}% of total</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
