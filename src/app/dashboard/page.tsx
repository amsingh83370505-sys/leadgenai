import { ArrowUpRight, ArrowDownRight, Target, Network, CheckCircle2 } from "lucide-react";

export default function DashboardOverview() {
  const stats = [
    { name: "Total Qualified Leads", value: "1,248", change: "+12.5%", trend: "up", icon: Target },
    { name: "Active Workflows", value: "24", change: "+4.1%", trend: "up", icon: Network },
    { name: "Appointments Secured", value: "312", change: "-2.4%", trend: "down", icon: CheckCircle2 },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Overview</h1>
        <p className="mt-1 text-sm text-neutral-500">
          Real-time metrics and pipeline analytics for Acme Corp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.name} className="overflow-hidden rounded-xl bg-background p-6 shadow-sm border border-border">
            <div className="flex items-center gap-3 text-sm font-medium text-neutral-500">
              <div className="p-2 rounded-md bg-neutral-100 dark:bg-neutral-900 border border-border">
                <stat.icon className="h-4 w-4 text-foreground" />
              </div>
              <p className="truncate">{stat.name}</p>
            </div>
            <div className="mt-5 flex items-end justify-between">
              <p className="text-3xl font-bold tracking-tight text-foreground">{stat.value}</p>
              <p className={`flex items-center text-xs font-semibold ${stat.trend === 'up' ? 'text-green-600' : 'text-red-500'}`}>
                {stat.trend === 'up' ? <ArrowUpRight className="mr-1 h-3 w-3" /> : <ArrowDownRight className="mr-1 h-3 w-3" />}
                {stat.change}
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-xl border border-border bg-background p-6 shadow-sm flex flex-col h-96">
          <h2 className="text-base font-semibold text-foreground mb-6">Pipeline Velocity</h2>
          <div className="flex-1 flex items-center justify-center border border-dashed border-border rounded-lg bg-neutral-50 dark:bg-neutral-900/50">
             <p className="text-sm text-neutral-400">Velocity visualization pending integration</p>
          </div>
        </div>
        
        <div className="rounded-xl border border-border bg-background p-6 shadow-sm flex flex-col h-96">
          <h2 className="text-base font-semibold text-foreground mb-6">Recent Automations</h2>
          <div className="flex-1 flex items-center justify-center border border-dashed border-border rounded-lg bg-neutral-50 dark:bg-neutral-900/50">
             <p className="text-sm text-neutral-400">Workflow event feed pending integration</p>
          </div>
        </div>
      </div>
    </div>
  );
}
