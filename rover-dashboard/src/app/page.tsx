import Sidebar from "@/components/Sidebar";
import StatCard from "@/components/StatCard";
import RoverTable from "@/components/RoverTable";

const stats = [
  {
    title: "Total Rovers",
    value: "48",
    icon: "trending_up",
    change: "+12% from last month",
    changeType: "success" as const,
  },
  {
    title: "Available Now",
    value: "32",
    icon: "check_circle",
    change: "66% fleet availability",
    changeType: "neutral" as const,
  },
  {
    title: "Active Rentals",
    value: "16",
    icon: "schedule",
    change: "3 returning today",
    changeType: "neutral" as const,
  },
  {
    title: "Revenue (MTD)",
    value: "$124.8K",
    icon: "trending_up",
    change: "+8.2% from last month",
    changeType: "success" as const,
  },
];

export default function Home() {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <main className="flex flex-col flex-1 gap-6 p-8 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold font-mono">Rover Dashboard</h1>
            <p className="text-sm text-muted-foreground">
              Manage and monitor your rover fleet
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Rover Table */}
        <RoverTable />
      </main>
    </div>
  );
}
