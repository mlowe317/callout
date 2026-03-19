import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createOutboundCall } from "@/lib/vapi";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { phoneNumber, instructions } = await req.json();

  if (!phoneNumber) {
    return NextResponse.json({ error: "Phone number is required" }, { status: 400 });
  }

  // Create call record in DB first
  const { data: call, error: dbError } = await supabase
    .from("calls")
    .insert({
      user_id: user.id,
      phone_number: phoneNumber,
      instructions: instructions || null,
      status: "queued",
    })
    .select()
    .single();

  if (dbError || !call) {
    return NextResponse.json({ error: "Failed to create call record" }, { status: 500 });
  }

  try {
    const vapiCall = await createOutboundCall({
      phoneNumber,
      assistantId: process.env.VAPI_ASSISTANT_ID!,
      phoneNumberId: process.env.VAPI_PHONE_NUMBER_ID!,
      assistantOverrides: instructions
        ? {
            systemPrompt: `You are a helpful AI assistant making a phone call on behalf of a user. Here are the user's instructions for this call:\n\n${instructions}\n\nCarry out the call accordingly. Be polite, professional, and concise.`,
          }
        : undefined,
      metadata: { callId: call.id, userId: user.id },
    });

    // Update with Vapi call ID
    await supabase
      .from("calls")
      .update({ vapi_call_id: vapiCall.id, status: "in-progress" })
      .eq("id", call.id);

    return NextResponse.json({ success: true, callId: call.id, vapiCallId: vapiCall.id });
  } catch (err) {
    // Mark call as failed
    await supabase
      .from("calls")
      .update({ status: "failed" })
      .eq("id", call.id);

    console.error("Vapi call failed:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to place call" },
      { status: 500 }
    );
  }
}
