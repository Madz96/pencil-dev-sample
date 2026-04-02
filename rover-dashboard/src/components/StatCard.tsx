interface StatCardProps {
  title: string;
  value: string;
  icon: string;
  change: string;
  changeType: "success" | "warning" | "neutral";
}

export default function StatCard({
  title,
  value,
  icon,
  change,
  changeType,
}: StatCardProps) {
  const changeColors = {
    success: "text-success-foreground",
    warning: "text-warning-foreground",
    neutral: "text-muted-foreground",
  };

  return (
    <div className="flex flex-col flex-1 bg-card rounded-2xl border border-border">
      <div className="flex flex-col gap-1 px-6 py-4">
        <span className="text-sm text-muted-foreground">{title}</span>
        <span className="text-[32px] font-bold font-mono">{value}</span>
      </div>
      <div className="flex items-center gap-2 px-6 pb-4">
        <span
          className={`material-symbols-sharp text-[16px] ${changeColors[changeType]}`}
        >
          {icon}
        </span>
        <span
          className={`text-xs ${
            changeType === "neutral"
              ? "text-muted-foreground"
              : changeColors[changeType]
          }`}
        >
          {change}
        </span>
      </div>
    </div>
  );
}
