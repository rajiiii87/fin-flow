import { motion } from "framer-motion";
import { Wifi } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function CreditCard() {
  const { profile } = useApp();

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="mt-4">
      <div className="gradient-primary rounded-2xl p-6 text-primary-foreground relative overflow-hidden max-w-sm">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-10 translate-x-10" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-10 -translate-x-10" />
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
            <span className="text-sm font-medium opacity-80">FinanceHub</span>
            <Wifi className="h-5 w-5 opacity-80" />
          </div>
          <p className="text-lg tracking-[0.25em] font-mono mb-6">•••• •••• •••• 4291</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] opacity-60 uppercase tracking-wider">Card Holder</p>
              <p className="text-sm font-medium">{profile.name}</p>
            </div>
            <div>
              <p className="text-[10px] opacity-60 uppercase tracking-wider">Expires</p>
              <p className="text-sm font-medium">09/28</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
