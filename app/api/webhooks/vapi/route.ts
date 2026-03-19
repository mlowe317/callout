import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const supabase = createAdminClient();

  const { message } = body;
  if (!message) return NextResponse.json({ received: true });

  const vapiCallId = message.call?.id;
  if (!vapiCallId) return NextResponse.json({ received: true });

  try {
    switch (message.type) {
      case "call-started": {
        await supabase
          .from("calls")
          .update({ status: "in-progress", started_at: new Date().toISOString() })
          .eq("vapi_call_id", vapiCallId);
        break;
      }

      case "call-ended":
      case "end-of-call-report": {
        // Prefer structured messages array, fall back to string transcript
        const transcript =
          message.artifact?.messages ||
          message.artifact?.transcript ||
          message.transcript ||
          null;
        const summary = message.analysis?.summary || message.summary;
        const duration = message.call?.duration
          ? Math.round(message.call.duration)
          : undefined;
        const endedReason = message.endedReason || message.call?.endedReason;

        await supabase
          .from("calls")
          .update({
            status: "ended",
            ended_at: new Date().toISOString(),
            transcript: transcript || null,
            summary: summary || null,
            duration: duration || null,
            ended_reason: endedReason || null,
          })
          .eq("vapi_call_id", vapiCallId);
        break;
      }

      case "transcript": {
        // Real-time transcript updates (optional)
        if (message.transcriptType === "final") {
          const { data: call } = await supabase
            .from("calls")
            .select("transcript")
            .eq("vapi_call_id", vapiCallId)
            .single();

          if (call) {
            const existing = Array.isArray(call.transcript) ? call.transcript : [];
            await supabase
              .from("calls")
              .update({
                transcript: [
                  ...existing,
                  {
                    role: message.role,
                    text: message.transcript,
                    timestamp: new Date().toISOString(),
                  },
                ],
              })
              .eq("vapi_call_id", vapiCallId);
          }
        }
        break;
      }

      case "status-update": {
        const status = message.status;
        if (status === "ended" || status === "failed") {
          await supabase
            .from("calls")
            .update({ status, ended_at: new Date().toISOString() })
            .eq("vapi_call_id", vapiCallId);
        } else if (status) {
          await supabase
            .from("calls")
            .update({ status })
            .eq("vapi_call_id", vapiCallId);
        }
        break;
      }
    }
  } catch (err) {
    console.error("Webhook error:", err);
  }

  return NextResponse.json({ received: true });
}
