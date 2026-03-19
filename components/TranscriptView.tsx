import { MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

interface TranscriptMessage {
  role: string;
  text?: string;
  message?: string;
  timestamp?: string;
}

export default function TranscriptView({
  transcript,
  status,
}: {
  transcript: TranscriptMessage[] | string | null;
  status: string;
}) {
  if (!transcript) {
    if (status === "in-progress" || status === "ringing") {
      return (
        <div className="text-center py-8">
          <div className="flex items-center justify-center gap-2 text-blue-400 mb-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-75" />
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-150" />
          </div>
          <p className="text-sm text-slate-400">Call is in progress...</p>
        </div>
      );
    }
    return (
      <div className="text-center py-8">
        <MessageSquare className="w-8 h-8 text-slate-600 mx-auto mb-3" />
        <p className="text-sm text-slate-500">No transcript available</p>
      </div>
    );
  }

  // Handle string transcript (raw text from Vapi)
  if (typeof transcript === "string") {
    return (
      <pre className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
        {transcript}
      </pre>
    );
  }

  // Handle structured transcript
  if (Array.isArray(transcript) && transcript.length === 0) {
    return (
      <div className="text-center py-8">
        <MessageSquare className="w-8 h-8 text-slate-600 mx-auto mb-3" />
        <p className="text-sm text-slate-500">Transcript is empty</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {(transcript as TranscriptMessage[]).map((msg, i) => {
        const isAI = msg.role === "assistant" || msg.role === "bot";
        const text = msg.text || msg.message || "";
        return (
          <div key={i} className={cn("flex gap-3", isAI ? "" : "flex-row-reverse")}>
            <div
              className={cn(
                "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                isAI ? "bg-purple-500/30 text-purple-300" : "bg-slate-600 text-slate-300"
              )}
            >
              {isAI ? "AI" : "P"}
            </div>
            <div
              className={cn(
                "max-w-[80%] rounded-xl px-4 py-2.5 text-sm leading-relaxed",
                isAI
                  ? "bg-purple-500/10 border border-purple-500/20 text-slate-200"
                  : "bg-white/10 border border-white/10 text-slate-200"
              )}
            >
              {text}
            </div>
          </div>
        );
      })}
    </div>
  );
}
