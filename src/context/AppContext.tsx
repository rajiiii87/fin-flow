import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Role = "admin" | "viewer";
export type TransactionType = "income" | "expense";
export type TransactionStatus = "success" | "pending" | "failed";
export type Category = "Food" | "Travel" | "Shopping" | "Bills" | "Salary" | "Freelance" | "Entertainment" | "Health";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: Category;
  type: TransactionType;
  amount: number;
  status: TransactionStatus;
}

export interface Notification {
  id: string;
  icon: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  type: "credit" | "payment" | "alert";
}

export interface UserProfile {
  name: string;
  email: string;
  bio: string;
  avatarUrl: string;
}

interface AppState {
  role: Role;
  setRole: (r: Role) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id">) => void;
  editTransaction: (id: string, t: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  notifications: Notification[];
  addNotification: (n: Omit<Notification, "id">) => void;
  markNotificationRead: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  profile: UserProfile;
  setProfile: (profile: Partial<UserProfile>) => void;
  monthlyBudget: number;
  setMonthlyBudget: (budget: number) => void;
}

const AppContext = createContext<AppState | null>(null);

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "1", date: "2026-04-01", description: "Grocery Store", category: "Food", type: "expense", amount: 85.50, status: "success" },
  { id: "2", date: "2026-04-01", description: "Monthly Salary", category: "Salary", type: "income", amount: 5200, status: "success" },
  { id: "3", date: "2026-03-30", description: "Netflix Subscription", category: "Entertainment", type: "expense", amount: 15.99, status: "success" },
  { id: "4", date: "2026-03-29", description: "Flight to NYC", category: "Travel", type: "expense", amount: 340, status: "success" },
  { id: "5", date: "2026-03-28", description: "Freelance Project", category: "Freelance", type: "income", amount: 1200, status: "success" },
  { id: "6", date: "2026-03-27", description: "Electric Bill", category: "Bills", type: "expense", amount: 120, status: "pending" },
  { id: "7", date: "2026-03-26", description: "New Shoes", category: "Shopping", type: "expense", amount: 89.99, status: "success" },
  { id: "8", date: "2026-03-25", description: "Pharmacy", category: "Health", type: "expense", amount: 45, status: "success" },
  { id: "9", date: "2026-03-24", description: "Restaurant Dinner", category: "Food", type: "expense", amount: 62.30, status: "success" },
  { id: "10", date: "2026-03-23", description: "Bonus Payment", category: "Salary", type: "income", amount: 800, status: "success" },
  { id: "11", date: "2026-03-22", description: "Internet Bill", category: "Bills", type: "expense", amount: 59.99, status: "failed" },
  { id: "12", date: "2026-03-21", description: "Coffee Shop", category: "Food", type: "expense", amount: 12.50, status: "success" },
  { id: "13", date: "2026-03-20", description: "Uber Ride", category: "Travel", type: "expense", amount: 24.00, status: "success" },
  { id: "14", date: "2026-03-19", description: "Online Course", category: "Entertainment", type: "expense", amount: 49.99, status: "success" },
  { id: "15", date: "2026-03-18", description: "Freelance Design", category: "Freelance", type: "income", amount: 650, status: "pending" },
];

const MOCK_NOTIFICATIONS: Notification[] = [
  { id: "1", icon: "💰", title: "Salary Credited", description: "Your monthly salary of $5,200 has been credited.", timestamp: "2026-04-01T09:00:00", read: false, type: "credit" },
  { id: "2", icon: "💳", title: "Payment Successful", description: "Payment of $85.50 to Grocery Store completed.", timestamp: "2026-04-01T10:30:00", read: false, type: "payment" },
  { id: "3", icon: "⚠️", title: "Bill Overdue", description: "Your electric bill payment of $120 is overdue.", timestamp: "2026-03-28T14:00:00", read: true, type: "alert" },
  { id: "4", icon: "💰", title: "Freelance Payment", description: "Received $1,200 for freelance project.", timestamp: "2026-03-28T11:00:00", read: true, type: "credit" },
  { id: "5", icon: "🔔", title: "Savings Goal Update", description: "You're 72% toward your savings goal!", timestamp: "2026-03-27T08:00:00", read: false, type: "alert" },
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>(() => (localStorage.getItem("fin-role") as Role) || "admin");
  const [theme, setTheme] = useState<"dark" | "light">(() => (localStorage.getItem("fin-theme") as "dark" | "light") || "dark");
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("fin-transactions");
    return saved ? JSON.parse(saved) : MOCK_TRANSACTIONS;
  });
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [searchQuery, setSearchQuery] = useState("");

  const defaultProfile: UserProfile = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    bio: "Personal finance enthusiast",
    avatarUrl: "",
  };

  const [profile, setProfileState] = useState<UserProfile>(() => {
    const saved = localStorage.getItem("fin-profile");
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [monthlyBudget, setMonthlyBudgetState] = useState<number>(() => {
    const saved = localStorage.getItem("fin-monthly-budget");
    return saved ? parseFloat(saved) : 50000; // Default budget of ₹50,000
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("fin-theme", theme);
  }, [theme]);

  useEffect(() => { localStorage.setItem("fin-role", role); }, [role]);
  useEffect(() => { localStorage.setItem("fin-transactions", JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem("fin-profile", JSON.stringify(profile)); }, [profile]);
  useEffect(() => { localStorage.setItem("fin-monthly-budget", monthlyBudget.toString()); }, [monthlyBudget]);

  const toggleTheme = () => setTheme(t => t === "dark" ? "light" : "dark");

  const addTransaction = (t: Omit<Transaction, "id">) => {
    const newTransaction = { ...t, id: crypto.randomUUID() };
    setTransactions(prev => [newTransaction, ...prev]);

    // Check for high spending notification (₹10,000+)
    if (t.type === "expense" && t.amount >= 10000) {
      addNotification({
        icon: "💰",
        title: "High spending detected",
        description: `Large transaction of ₹${t.amount.toLocaleString()} for ${t.description}`,
        timestamp: new Date().toISOString(),
        read: false,
        type: "alert",
      });
    }

    // Check for budget limit exceeded
    if (t.type === "expense") {
      const currentDate = new Date();
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();

      const currentMonthExpenses = [...transactions, newTransaction]
        .filter(tx => {
          const txDate = new Date(tx.date);
          return tx.type === "expense" && txDate.getMonth() === currentMonth && txDate.getFullYear() === currentYear;
        })
        .reduce((sum, tx) => sum + tx.amount, 0);

      if (currentMonthExpenses > monthlyBudget) {
        addNotification({
          icon: "🚨",
          title: "Budget limit exceeded",
          description: `Monthly expenses (₹${currentMonthExpenses.toLocaleString()}) have exceeded your budget of ₹${monthlyBudget.toLocaleString()}`,
          timestamp: new Date().toISOString(),
          read: false,
          type: "alert",
        });
      }
    }
  };

  const editTransaction = (id: string, updates: Partial<Transaction>) => {
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const deleteTransaction = (id: string) => {
    const transactionToDelete = transactions.find(t => t.id === id);
    setTransactions(prev => prev.filter(t => t.id !== id));

    // Add notification for transaction deletion
    if (transactionToDelete) {
      addNotification({
        icon: "🗑️",
        title: "Transaction deleted",
        description: `${transactionToDelete.description} (₹${transactionToDelete.amount.toLocaleString()}) has been deleted`,
        timestamp: new Date().toISOString(),
        read: false,
        type: "alert",
      });
    }
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addNotification = (n: Omit<Notification, "id">) => {
    setNotifications(prev => [{ ...n, id: crypto.randomUUID() }, ...prev]);
  };

  const setProfile = (next: Partial<UserProfile>) => {
    setProfileState(prev => ({ ...prev, ...next }));
  };

  const updateMonthlyBudget = (budget: number) => {
    setMonthlyBudgetState(budget);
  };

  return (
    <AppContext.Provider value={{ role, setRole, theme, toggleTheme, transactions, addTransaction, editTransaction, deleteTransaction, notifications, addNotification, markNotificationRead, searchQuery, setSearchQuery, profile, setProfile, monthlyBudget, setMonthlyBudget: updateMonthlyBudget }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
