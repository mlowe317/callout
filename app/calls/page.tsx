import { createClient } from "@/lib/supabase/server";
import CallsList from "@/components/CallsList";

export default async function CallsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: calls } = await supabase
    .from("calls")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  return (
    <div className="p-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Call History</h1>
        <p className="text-slate-400 mt-1">All your AI-powered calls</p>
      </div>
      <CallsList calls={calls ?? []} />
    </div>
  );
}
