import { SummaryCards } from "@/components/dashboard/SummaryCards";
import { DashboardCharts } from "@/components/dashboard/DashboardCharts";
import { InsightsPanel } from "@/components/dashboard/InsightsPanel";
import { CreditCard } from "@/components/dashboard/CreditCard";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { SavingsGoal } from "@/components/dashboard/SavingsGoal";

const Index = () => {
  return (
    <div className="space-y-0">
      <h2 className="text-2xl font-bold text-foreground mb-6">Dashboard</h2>
      <SummaryCards />
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-4">
        <div className="xl:col-span-2">
          <DashboardCharts />
          <InsightsPanel />
        </div>
        <div>
          <CreditCard />
          <SavingsGoal />
          <RecentTransactions />
        </div>
      </div>
    </div>
  );
};

export default Index;
