import Link from "next/link";
import { Phone, Clock } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatDuration, formatPhone } from "@/lib/utils";

interface Call {
  id: string;
  phone_number: string;
  status: string;
  duration: number | null;
  created_at: string;
  instructions: string | null;
}

export default function RecentCalls({ calls }: { calls: Call[] }) {
  if (calls.length === 0) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-xl p-8 text-center">
        <Phone className="w-8 h-8 text-slate-600 mx-auto mb-3" />
        <p className="text-slate-400 text-sm">No calls yet. Place your first call!</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {calls.map((call) => (
        <Link
          key={call.id}
          href={`/calls/${call.id}`}
          className="flex items-center gap-4 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl p-4 transition-colors group"
        >
          <div className="w-9 h-9 bg-slate-700 rounded-lg flex items-center justify-center shrink-0">
            <Phone className="w-4 h-4 text-slate-400" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm">{formatPhone(call.phone_number)}</div>
            {call.instructions && (
              <div className="text-xs text-slate-500 truncate mt-0.5">{call.instructions}</div>
            )}
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <StatusBadge status={call.status} />
            {call.duration ? (
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Clock className="w-3 h-3" />
                {formatDuration(call.duration)}
              </div>
            ) : (
              <div className="text-xs text-slate-600">
                {new Date(call.created_at).toLocaleDateString()}
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
