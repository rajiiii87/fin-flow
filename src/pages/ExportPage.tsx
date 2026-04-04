import { useApp } from "@/context/AppContext";
import { Download, FileJson, FileSpreadsheet } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function ExportPage() {
  const { transactions } = useApp();

  const exportCSV = () => {
    const headers = "Date,Description,Category,Type,Amount,Status";
    const rows = transactions.map(t => `${t.date},${t.description},${t.category},${t.type},${t.amount},${t.status}`);
    const blob = new Blob([headers + "\n" + rows.join("\n")], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "transactions.csv"; a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV exported!");
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(transactions, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "transactions.json"; a.click();
    URL.revokeObjectURL(url);
    toast.success("JSON exported!");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-6">Export Data</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={exportCSV} className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-secondary/30 transition-colors cursor-pointer">
          <FileSpreadsheet className="h-8 w-8 text-success" />
          <p className="text-sm font-medium text-foreground">Export as CSV</p>
          <p className="text-xs text-muted-foreground">Spreadsheet format</p>
        </motion.button>
        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={exportJSON} className="glass-card p-6 flex flex-col items-center gap-3 hover:bg-secondary/30 transition-colors cursor-pointer">
          <FileJson className="h-8 w-8 text-primary" />
          <p className="text-sm font-medium text-foreground">Export as JSON</p>
          <p className="text-xs text-muted-foreground">Developer format</p>
        </motion.button>
      </div>
    </div>
  );
}
