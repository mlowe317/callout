import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  // Get the call record to find the Vapi call ID
  const { data: call } = await supabase
    .from("calls")
    .select("vapi_call_id")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!call?.vapi_call_id) {
    return NextResponse.json({ error: "Call not found" }, { status: 404 });
  }

  // Fetch from Vapi
  const vapiRes = await fetch(`https://api.vapi.ai/call/${call.vapi_call_id}`, {
    headers: { Authorization: `Bearer ${process.env.VAPI_API_KEY}` },
  });

  if (!vapiRes.ok) {
    return NextResponse.json({ error: "Failed to fetch from Vapi" }, { status: 502 });
  }

  const vapiCall = await vapiRes.json();

  const transcript =
    vapiCall.artifact?.messages ||
    vapiCall.artifact?.transcript ||
    null;
  const summary = vapiCall.analysis?.summary || null;
  const duration = vapiCall.duration ? Math.round(vapiCall.duration) : null;
  const status = vapiCall.status === "ended" ? "ended" : vapiCall.status;
  const endedReason = vapiCall.endedReason || null;

  await supabase
    .from("calls")
    .update({ transcript, summary, duration, status, ended_reason: endedReason })
    .eq("id", id);

  return NextResponse.json({ success: true });
}
