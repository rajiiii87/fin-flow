import { useState } from "react";
import { motion } from "framer-motion";
import { useApp, type Transaction } from "@/context/AppContext";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Download } from "lucide-react";

const tooltipStyle = { background: "hsl(223, 40%, 10%)", border: "1px solid hsl(223, 30%, 18%)", borderRadius: "12px", color: "hsl(210, 40%, 98%)" };

export default function Reports() {
  const { transactions, addNotification } = useApp();
  const [view, setView] = useState<"weekly" | "monthly" | "yearly">("monthly");

  const downloadCSV = (data: Transaction[], filename: string) => {
    const headers = Object.keys(data[0] || {});
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => row[header]).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Add notification for data export
    addNotification({
      icon: "📊",
      title: "Data exported",
      description: `Financial data has been exported to ${filename}`,
      timestamp: new Date().toISOString(),
      read: false,
      type: "alert",
    });
  };

  const downloadTrendsData = () => {
    const filename = `financial-trends-${view}-${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(chartData, filename);
  };

  const downloadCategoryData = () => {
    const filename = `category-comparison-${new Date().toISOString().split('T')[0]}.csv`;
    downloadCSV(categoryData, filename);
  };

  const getLastNDays = (n: number) => {
    const days: { date: Date; label: string }[] = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      days.push({ date: d, label: d.toLocaleDateString("en", { weekday: "short" }) });
    }
    return days;
  };

  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const m = new Date();
    m.setMonth(m.getMonth() - (5 - i));
    const month = m.getMonth();
    const year = m.getFullYear();
    const label = m.toLocaleString("en", { month: "short" });

    const income = transactions
      .filter(t => t.type === "income")
      .filter(t => {
        const d = new Date(t.date);
        return d.getFullYear() === year && d.getMonth() === month;
      })
      .reduce((s, t) => s + t.amount, 0);

    const expenses = transactions
      .filter(t => t.type === "expense")
      .filter(t => {
        const d = new Date(t.date);
        return d.getFullYear() === year && d.getMonth() === month;
      })
      .reduce((s, t) => s + t.amount, 0);

    return { month: label, income, expenses };
  });

  const weeklyData = getLastNDays(7).map(({ date, label }) => {
    const income = transactions
      .filter(t => t.type === "income")
      .filter(t => {
        const d = new Date(t.date);
        return d.toDateString() === date.toDateString();
      })
      .reduce((s, t) => s + t.amount, 0);

    const expenses = transactions
      .filter(t => t.type === "expense")
      .filter(t => {
        const d = new Date(t.date);
        return d.toDateString() === date.toDateString();
      })
      .reduce((s, t) => s + t.amount, 0);

    return { day: label, income, expenses };
  });

  const yearlyData = Array.from({ length: 5 }, (_, i) => {
    const year = new Date().getFullYear() - (4 - i);

    const income = transactions
      .filter(t => t.type === "income")
      .filter(t => new Date(t.date).getFullYear() === year)
      .reduce((s, t) => s + t.amount, 0);

    const expenses = transactions
      .filter(t => t.type === "expense")
      .filter(t => new Date(t.date).getFullYear() === year)
      .reduce((s, t) => s + t.amount, 0);

    return { year: String(year), income, expenses };
  });

  const chartData = view === "weekly" ? weeklyData : view === "yearly" ? yearlyData : monthlyData;

  const categoryData = ["Food", "Travel", "Shopping", "Bills", "Entertainment", "Health"].map(cat => {
    const total = transactions.filter(t => t.category === cat && t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { category: cat, amount: total };
  });

  const views = ["weekly", "monthly", "yearly"] as const;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">Reports & Analytics</h2>
        <div className="flex gap-1 bg-secondary rounded-xl p-1">
          {views.map(v => (
            <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${view === v ? "gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{v}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Monthly Trends</h3>
            <button
              onClick={downloadTrendsData}
              className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
              title="Download data as CSV"
            >
              <Download className="h-4 w-4 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(223, 30%, 18%)" />
              <XAxis dataKey={view === "weekly" ? "day" : view === "yearly" ? "year" : "month"} stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="income" stroke="hsl(142, 71%, 45%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="expenses" stroke="hsl(0, 84%, 60%)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Category Comparison</h3>
            <button
              onClick={downloadCategoryData}
              className="p-1.5 rounded-lg hover:bg-secondary transition-colors"
              title="Download data as CSV"
            >
              <Download className="h-4 w-4 text-muted-foreground hover:text-foreground" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(223, 30%, 18%)" />
              <XAxis type="number" stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <YAxis type="category" dataKey="category" stroke="hsl(218, 11%, 55%)" fontSize={12} width={90} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="amount" fill="hsl(217, 91%, 60%)" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
