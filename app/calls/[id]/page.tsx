import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatDuration, formatPhone } from "@/lib/utils";
import { Phone, Clock, Calendar, ArrowLeft } from "lucide-react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import TranscriptView from "@/components/TranscriptView";
import SyncTranscriptButton from "@/components/SyncTranscriptButton";

export default async function CallDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: call } = await supabase
    .from("calls")
    .select("*")
    .eq("id", id)
    .eq("user_id", user!.id)
    .single();

  if (!call) notFound();

  return (
    <div className="p-8 max-w-4xl">
      <Link href="/calls" className="inline-flex items-center gap-2 text-slate-400 hover:text-white text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to calls
      </Link>

      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-purple-400" />
            </div>
            <h1 className="text-2xl font-bold">{formatPhone(call.phone_number)}</h1>
          </div>
          <StatusBadge status={call.status} />
        </div>
        <div className="text-right text-sm text-slate-400">
          <div className="flex items-center gap-1.5 justify-end mb-1">
            <Calendar className="w-3.5 h-3.5" />
            {new Date(call.created_at).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </div>
          {call.duration && (
            <div className="flex items-center gap-1.5 justify-end">
              <Clock className="w-3.5 h-3.5" />
              {formatDuration(call.duration)}
            </div>
          )}
        </div>
      </div>

      {call.instructions && (
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-3">
            Call Instructions
          </h2>
          <p className="text-slate-200 leading-relaxed">{call.instructions}</p>
        </div>
      )}

      {call.summary && (
        <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-6 mb-6">
          <h2 className="text-sm font-semibold text-purple-400 uppercase tracking-wide mb-3">
            Summary
          </h2>
          <p className="text-slate-200 leading-relaxed">{call.summary}</p>
        </div>
      )}

      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">
            Transcript
          </h2>
          <SyncTranscriptButton callId={id} />
        </div>
        <TranscriptView transcript={call.transcript} status={call.status} />
      </div>
    </div>
  );
}
