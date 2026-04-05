import { motion } from "framer-motion";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, Legend } from "recharts";
import { useApp } from "@/context/AppContext";

const chartCard = "glass-card p-5";

export function DashboardCharts() {
  const { transactions } = useApp();

  // Generate balance trend from transactions
  const generateBalanceTrend = () => {
    const monthlyData: { [key: string]: { income: number; expenses: number; monthIndex: number; year: number } } = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      const monthIndex = date.getMonth();
      const year = date.getFullYear();
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expenses: 0, monthIndex, year };
      }
      if (t.type === 'income') {
        monthlyData[monthKey].income += t.amount;
      } else {
        monthlyData[monthKey].expenses += t.amount;
      }
    });

    let balance = 0;
    return Object.entries(monthlyData)
      .sort((a, b) => {
        const [, aData] = a;
        const [, bData] = b;
        // Sort by year first, then by month
        if (aData.year !== bData.year) {
          return aData.year - bData.year;
        }
        return aData.monthIndex - bData.monthIndex;
      })
      .map(([month, data]) => {
        balance += data.income - data.expenses;
        return { month, balance: Math.round(balance) };
      })
      .slice(-12);
  };

  // Generate income vs expenses by month
  const generateIncomeVsExpenses = () => {
    const monthlyData: { [key: string]: { income: number; expenses: number; monthIndex: number } } = {};
    
    transactions.forEach(t => {
      const date = new Date(t.date);
      const monthKey = date.toLocaleString('default', { month: 'short' });
      const monthIndex = date.getMonth();
      
      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = { income: 0, expenses: 0, monthIndex };
      }
      if (t.type === 'income') {
        monthlyData[monthKey].income += t.amount;
      } else {
        monthlyData[monthKey].expenses += t.amount;
      }
    });

    return Object.entries(monthlyData)
      .sort((a, b) => {
        const [, aData] = a;
        const [, bData] = b;
        return aData.monthIndex - bData.monthIndex;
      })
      .map(([month, data]) => ({
        month,
        income: Math.round(data.income),
        expenses: Math.round(data.expenses),
      }))
      .slice(-6);
  };

  // Generate spending by category
  const generateSpendingByCategory = () => {
    const categoryData: { [key: string]: number } = {};
    const colors: { [key: string]: string } = {
      "Food": "hsl(217, 91%, 60%)",
      "Travel": "hsl(262, 83%, 58%)",
      "Shopping": "hsl(142, 71%, 45%)",
      "Bills": "hsl(38, 92%, 50%)",
      "Entertainment": "hsl(340, 82%, 52%)",
      "Health": "hsl(190, 90%, 50%)",
    };

    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        if (!categoryData[t.category]) {
          categoryData[t.category] = 0;
        }
        categoryData[t.category] += t.amount;
      });

    return Object.entries(categoryData)
      .map(([name, value]) => ({
        name,
        value: Math.round(value),
        color: colors[name] || "hsl(217, 91%, 60%)",
      }))
      .sort((a, b) => b.value - a.value);
  };

  const lineData = generateBalanceTrend();
  const barData = generateIncomeVsExpenses();
  const pieData = generateSpendingByCategory();
  const hasTransactions = transactions.length > 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className={`${chartCard} lg:col-span-2`}>
        <h3 className="text-sm font-semibold text-foreground mb-4">Balance Trend</h3>
        {hasTransactions ? (
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={lineData}>
              <defs>
                <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(223, 30%, 18%)" />
              <XAxis dataKey="month" stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(223, 40%, 10%)", border: "1px solid hsl(223, 30%, 18%)", borderRadius: "12px", color: "hsl(210, 40%, 98%)" }} />
              <Area type="monotone" dataKey="balance" stroke="hsl(217, 91%, 60%)" fill="url(#balanceGrad)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[280px] text-muted-foreground">
            <div className="text-center">
              <p className="text-lg font-medium mb-2">No transactions yet</p>
              <p className="text-sm">Add your first transaction to see balance trends</p>
            </div>
          </div>
        )}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className={chartCard}>
        <h3 className="text-sm font-semibold text-foreground mb-4">Income vs Expenses</h3>
        {hasTransactions ? (
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(223, 30%, 18%)" />
              <XAxis dataKey="month" stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <YAxis stroke="hsl(218, 11%, 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(223, 40%, 10%)", border: "1px solid hsl(223, 30%, 18%)", borderRadius: "12px", color: "hsl(210, 40%, 98%)" }} />
              <Bar dataKey="income" fill="hsl(217, 91%, 60%)" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expenses" fill="hsl(262, 83%, 58%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[260px] text-muted-foreground">
            <div className="text-center">
              <p className="text-lg font-medium mb-2">No transactions yet</p>
              <p className="text-sm">Add your first transaction to see income vs expenses</p>
            </div>
          </div>
        )}
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className={chartCard}>
        <h3 className="text-sm font-semibold text-foreground mb-4">Spending by Category</h3>
        {hasTransactions ? (
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={95} paddingAngle={3} dataKey="value">
                {pieData.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "hsl(223, 40%, 10%)", border: "1px solid hsl(223, 30%, 18%)", borderRadius: "12px", color: "hsl(210, 40%, 98%)" }} />
              <Legend iconType="circle" wrapperStyle={{ fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-[260px] text-muted-foreground">
            <div className="text-center">
              <p className="text-lg font-medium mb-2">No transactions yet</p>
              <p className="text-sm">Add your first transaction to see spending by category</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
