import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, AlertTriangle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { useEffect } from "react";

export function InsightsPanel() {
  const { transactions, notifications, addNotification, monthlyBudget } = useApp();

  // Calculate current month totals
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();

  const currentMonthTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.date);
    return transactionDate.getMonth() === currentMonth && transactionDate.getFullYear() === currentYear;
  });

  const totalIncome = currentMonthTransactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = currentMonthTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const expensesByCategory: Record<string, number> = {};
  transactions.filter(t => t.type === "expense").forEach(t => {
    expensesByCategory[t.category] = (expensesByCategory[t.category] || 0) + t.amount;
  });

  const topCategory = Object.entries(expensesByCategory).sort((a, b) => b[1] - a[1])[0];

  // Check for overspending and add notification if needed
  useEffect(() => {
    if (totalExpenses > totalIncome && totalIncome > 0) {
      const overspendAmount = totalExpenses - totalIncome;
      const existingNotification = notifications.find(n => 
        n.title === "Alert: You are overspending" && !n.read
      );
      
      if (!existingNotification) {
        const newNotification = {
          id: `overspend-${Date.now()}`,
          icon: "⚠️",
          title: "Alert: You are overspending",
          description: `Your expenses have exceeded your income by ₹${overspendAmount.toLocaleString()} this month.`,
          timestamp: new Date().toISOString(),
          read: false,
          type: "alert" as const,
        };
        addNotification(newNotification);
      }
    }
  }, [totalExpenses, totalIncome, notifications, addNotification]);

  const insights = [];

  // Add overspending insight if applicable
  if (totalExpenses > totalIncome && totalIncome > 0) {
    const overspendAmount = totalExpenses - totalIncome;
    insights.push({
      icon: AlertTriangle,
      text: `Your expenses exceeded income by ₹${overspendAmount.toLocaleString()} this month`,
      color: "text-warning"
    });
  }

  // Add budget exceeded insight if applicable
  if (totalExpenses > monthlyBudget) {
    const overBudgetAmount = totalExpenses - monthlyBudget;
    insights.push({
      icon: AlertTriangle,
      text: `Budget limit exceeded by ₹${overBudgetAmount.toLocaleString()} this month`,
      color: "text-warning"
    });
  }

  // Add other insights
  if (topCategory) {
    insights.push({
      icon: AlertTriangle,
      text: `Highest spending: ${topCategory[0]} (₹${topCategory[1]?.toLocaleString()})`,
      color: "text-warning"
    });
  }

  insights.push(
    { icon: TrendingUp, text: "Income is up 8.2% compared to last month", color: "text-success" },
    { icon: Lightbulb, text: "You spent 18% more on Food this month — consider meal planning!", color: "text-primary" }
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="glass-card p-5 mt-4">
      <h3 className="text-sm font-semibold text-foreground mb-4">Smart Insights</h3>
      <div className="space-y-3">
        {insights.map((insight, i) => (
          <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
            <insight.icon className={`h-5 w-5 mt-0.5 ${insight.color} shrink-0`} />
            <p className="text-sm text-foreground">{insight.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
