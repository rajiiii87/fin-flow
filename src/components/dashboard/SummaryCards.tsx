import { TrendingUp, TrendingDown, Wallet, PiggyBank, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { motion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function SummaryCards() {
  const { transactions } = useApp();

  const totalIncome = transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? ((balance / totalIncome) * 100) : 0;

  const cards = [
    { title: "Total Balance", value: balance, change: 12.5, icon: Wallet, positive: true },
    { title: "Monthly Income", value: totalIncome, change: 8.2, icon: TrendingUp, positive: true },
    { title: "Monthly Expenses", value: totalExpenses, change: -3.1, icon: TrendingDown, positive: false },
    { title: "Savings Rate", value: savingsRate, change: 5.4, icon: PiggyBank, positive: true, isPercent: true },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1, duration: 0.4 }}
        >
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="glass-card p-5 hover:scale-[1.02] transition-transform duration-200 cursor-default group">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-muted-foreground">{card.title}</span>
                  <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <card.icon className="h-4 w-4 text-primary" />
                  </div>
                </div>
                <div className="text-2xl font-bold text-foreground">
                  {card.isPercent ? `${savingsRate.toFixed(1)}%` : `$${card.value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </div>
                <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${card.positive ? "text-success" : "text-destructive"}`}>
                  {card.positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                  {Math.abs(card.change)}% vs last month
                </div>
              </div>
            </TooltipTrigger>
            <TooltipContent>{card.title} compared to previous month</TooltipContent>
          </Tooltip>
        </motion.div>
      ))}
    </div>
  );
}
