"use client";
import { useState } from "react";
import Link from "next/link";
import { Phone, Clock, Calendar, Search } from "lucide-react";
import StatusBadge from "./StatusBadge";
import { formatDuration, formatPhone } from "@/lib/utils";

interface Call {
  id: string;
  phone_number: string;
  status: string;
  duration: number | null;
  created_at: string;
  instructions: string | null;
  summary: string | null;
}

export default function CallsList({ calls }: { calls: Call[] }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = calls.filter((call) => {
    const matchesSearch =
      !search ||
      call.phone_number.includes(search) ||
      call.instructions?.toLowerCase().includes(search.toLowerCase()) ||
      call.summary?.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || call.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      {/* Filters */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search calls..."
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <option value="all">All Status</option>
          <option value="ended">Completed</option>
          <option value="in-progress">In Progress</option>
          <option value="failed">Failed</option>
          <option value="queued">Queued</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-xl p-12 text-center">
          <Phone className="w-10 h-10 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400">
            {calls.length === 0 ? "No calls yet." : "No calls match your filters."}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((call) => (
            <Link
              key={call.id}
              href={`/calls/${call.id}`}
              className="flex items-center gap-4 bg-white/5 border border-white/10 hover:border-white/20 rounded-xl p-4 transition-colors"
            >
              <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5 text-slate-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium">{formatPhone(call.phone_number)}</div>
                {call.summary ? (
                  <div className="text-xs text-slate-400 truncate mt-0.5">{call.summary}</div>
                ) : call.instructions ? (
                  <div className="text-xs text-slate-500 truncate mt-0.5">{call.instructions}</div>
                ) : null}
              </div>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <StatusBadge status={call.status} />
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(call.created_at).toLocaleDateString()}
                  </span>
                  {call.duration && (
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDuration(call.duration)}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
