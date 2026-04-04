import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Pencil, Trash2, X, Filter } from "lucide-react";
import { useApp, Transaction, Category, TransactionType, TransactionStatus } from "@/context/AppContext";
import { toast } from "sonner";

const CATEGORIES: Category[] = ["Food", "Travel", "Shopping", "Bills", "Salary", "Freelance", "Entertainment", "Health"];
const TYPES: TransactionType[] = ["income", "expense"];
const STATUSES: TransactionStatus[] = ["success", "pending", "failed"];

const statusColors: Record<TransactionStatus, string> = {
  success: "bg-success/10 text-success",
  pending: "bg-warning/10 text-warning",
  failed: "bg-destructive/10 text-destructive",
};

export default function Transactions() {
  const { transactions, addTransaction, editTransaction, deleteTransaction, role, searchQuery } = useApp();
  const [localSearch, setLocalSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"date" | "amount">("date");
  const [page, setPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ date: "", description: "", category: "Food" as Category, type: "expense" as TransactionType, amount: "", status: "success" as TransactionStatus });
  const perPage = 8;

  const search = searchQuery || localSearch;

  const filtered = useMemo(() => {
    let data = [...transactions];
    if (search) data = data.filter(t => t.description.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase()));
    if (filterCategory !== "all") data = data.filter(t => t.category === filterCategory);
    if (filterType !== "all") data = data.filter(t => t.type === filterType);
    data.sort((a, b) => sortBy === "date" ? new Date(b.date).getTime() - new Date(a.date).getTime() : b.amount - a.amount);
    return data;
  }, [transactions, search, filterCategory, filterType, sortBy]);

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const openAdd = () => { setEditingId(null); setForm({ date: new Date().toISOString().split("T")[0], description: "", category: "Food", type: "expense", amount: "", status: "success" }); setShowModal(true); };
  const openEdit = (t: Transaction) => { setEditingId(t.id); setForm({ date: t.date, description: t.description, category: t.category, type: t.type, amount: t.amount.toString(), status: t.status }); setShowModal(true); };

  const handleSubmit = () => {
    if (!form.description || !form.amount) { toast.error("Fill all fields"); return; }
    if (editingId) {
      editTransaction(editingId, { ...form, amount: parseFloat(form.amount) });
      toast.success("Transaction updated");
    } else {
      addTransaction({ ...form, amount: parseFloat(form.amount) });
      toast.success("Transaction added");
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => { deleteTransaction(id); toast.success("Transaction deleted"); };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h2 className="text-2xl font-bold text-foreground">Transactions</h2>
        {role === "admin" && (
          <button onClick={openAdd} className="gradient-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:opacity-90 transition-opacity">
            <Plus className="h-4 w-4" /> Add Transaction
          </button>
        )}
      </div>

      <div className="glass-card p-4 mb-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={localSearch} onChange={e => { setLocalSearch(e.target.value); setPage(1); }} placeholder="Search..." className="w-full pl-10 pr-4 py-2 rounded-xl bg-secondary text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
        </div>
        <select value={filterCategory} onChange={e => { setFilterCategory(e.target.value); setPage(1); }} className="bg-secondary text-foreground text-sm px-3 py-2 rounded-xl focus:outline-none">
          <option value="all">All Categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={filterType} onChange={e => { setFilterType(e.target.value); setPage(1); }} className="bg-secondary text-foreground text-sm px-3 py-2 rounded-xl focus:outline-none">
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as "date" | "amount")} className="bg-secondary text-foreground text-sm px-3 py-2 rounded-xl focus:outline-none">
          <option value="date">Sort by Date</option>
          <option value="amount">Sort by Amount</option>
        </select>
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-4 text-muted-foreground font-medium">Date</th>
                <th className="text-left p-4 text-muted-foreground font-medium">Description</th>
                <th className="text-left p-4 text-muted-foreground font-medium hidden sm:table-cell">Category</th>
                <th className="text-left p-4 text-muted-foreground font-medium hidden md:table-cell">Type</th>
                <th className="text-right p-4 text-muted-foreground font-medium">Amount</th>
                <th className="text-center p-4 text-muted-foreground font-medium hidden sm:table-cell">Status</th>
                {role === "admin" && <th className="text-center p-4 text-muted-foreground font-medium">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {paginated.map(t => (
                <motion.tr key={t.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                  <td className="p-4 text-foreground">{t.date}</td>
                  <td className="p-4 text-foreground font-medium">{t.description}</td>
                  <td className="p-4 text-muted-foreground hidden sm:table-cell">{t.category}</td>
                  <td className="p-4 hidden md:table-cell">
                    <span className={`text-xs font-medium px-2 py-1 rounded-lg ${t.type === "income" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>{t.type}</span>
                  </td>
                  <td className={`p-4 text-right font-semibold ${t.type === "income" ? "text-success" : "text-foreground"}`}>
                    {t.type === "income" ? "+" : "-"}${t.amount.toFixed(2)}
                  </td>
                  <td className="p-4 text-center hidden sm:table-cell">
                    <span className={`text-xs font-medium px-2 py-1 rounded-lg capitalize ${statusColors[t.status]}`}>{t.status}</span>
                  </td>
                  {role === "admin" && (
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button onClick={() => openEdit(t)} className="p-1.5 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"><Pencil className="h-3.5 w-3.5" /></button>
                        <button onClick={() => handleDelete(t.id)} className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                      </div>
                    </td>
                  )}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="p-12 text-center text-muted-foreground">No transactions found.</div>}
        {totalPages > 1 && (
          <div className="flex items-center justify-between p-4 border-t border-border">
            <span className="text-xs text-muted-foreground">{filtered.length} transactions</span>
            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} className={`h-8 w-8 rounded-lg text-xs font-medium transition-colors ${page === i + 1 ? "gradient-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}>{i + 1}</button>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} onClick={e => e.stopPropagation()} className="glass-card p-6 w-full max-w-md bg-card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-foreground">{editingId ? "Edit" : "Add"} Transaction</h3>
                <button onClick={() => setShowModal(false)} className="text-muted-foreground hover:text-foreground"><X className="h-5 w-5" /></button>
              </div>
              <div className="space-y-4">
                <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl bg-secondary text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <div className="grid grid-cols-2 gap-3">
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as Category }))} className="bg-secondary text-foreground text-sm px-3 py-2.5 rounded-xl focus:outline-none">
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as TransactionType }))} className="bg-secondary text-foreground text-sm px-3 py-2.5 rounded-xl focus:outline-none">
                    {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <input type="number" placeholder="Amount" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))} className="w-full px-4 py-2.5 rounded-xl bg-secondary text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value as TransactionStatus }))} className="w-full bg-secondary text-foreground text-sm px-3 py-2.5 rounded-xl focus:outline-none">
                  {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <button onClick={handleSubmit} className="w-full gradient-primary text-primary-foreground py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity">
                  {editingId ? "Update" : "Add"} Transaction
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
