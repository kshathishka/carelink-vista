import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "operational" | "degraded" | "down";
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const variants = {
    operational: "bg-success/10 text-success border-success/20",
    degraded: "bg-warning/10 text-warning border-warning/20",
    down: "bg-destructive/10 text-destructive border-destructive/20",
  };

  const labels = {
    operational: "All Systems Operational",
    degraded: "Degraded Performance",
    down: "System Down",
  };

  return (
    <div className={cn("inline-flex items-center gap-2 px-3 py-1.5 rounded-full border", variants[status], className)}>
      <div className={cn("w-2 h-2 rounded-full", {
        "bg-success": status === "operational",
        "bg-warning": status === "degraded",
        "bg-destructive": status === "down",
      })} />
      <span className="text-sm font-medium">{labels[status]}</span>
    </div>
  );
}
