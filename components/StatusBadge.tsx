import { cn } from "@/lib/utils";

const statusConfig: Record<string, { label: string; className: string }> = {
  queued: { label: "Queued", className: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" },
  "in-progress": { label: "In Progress", className: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  ringing: { label: "Ringing", className: "bg-blue-500/20 text-blue-300 border-blue-500/30" },
  ended: { label: "Completed", className: "bg-green-500/20 text-green-300 border-green-500/30" },
  failed: { label: "Failed", className: "bg-red-500/20 text-red-300 border-red-500/30" },
  "no-answer": { label: "No Answer", className: "bg-slate-500/20 text-slate-300 border-slate-500/30" },
};

export default function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] ?? {
    label: status,
    className: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border", config.className)}>
      {config.label}
    </span>
  );
}
