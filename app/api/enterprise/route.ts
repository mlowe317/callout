import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, company, title, teamSize, useCase, message } = body;

  if (!name || !email || !company || !teamSize || !useCase) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const supabase = createAdminClient();
  const { error } = await supabase.from("enterprise_inquiries").insert({
    name,
    email,
    company,
    title: title || null,
    team_size: teamSize,
    use_case: useCase,
    message: message || null,
  });

  if (error) {
    console.error("Enterprise inquiry insert error:", error);
    return NextResponse.json({ error: "Failed to save inquiry" }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
