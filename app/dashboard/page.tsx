import { createClient } from "@/lib/supabase/server";
import NewCallForm from "@/components/NewCallForm";
import RecentCalls from "@/components/RecentCalls";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: recentCalls } = await supabase
    .from("calls")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false })
    .limit(5);

  const { count: totalCalls } = await supabase
    .from("calls")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id);

  const { count: completedCalls } = await supabase
    .from("calls")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user!.id)
    .eq("status", "ended");

  return (
    <div className="p-8 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-400 mt-1">Place a new call or review recent activity</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Calls", value: totalCalls ?? 0 },
          { label: "Completed", value: completedCalls ?? 0 },
          { label: "In Progress", value: (totalCalls ?? 0) - (completedCalls ?? 0) > 0 ? (totalCalls ?? 0) - (completedCalls ?? 0) : 0 },
          { label: "This Month", value: recentCalls?.length ?? 0 },
        ].map(({ label, value }) => (
          <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4">
            <div className="text-2xl font-bold">{value}</div>
            <div className="text-sm text-slate-400 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-semibold mb-4">Place a New Call</h2>
          <NewCallForm />
        </div>
        <div>
          <h2 className="text-lg font-semibold mb-4">Recent Calls</h2>
          <RecentCalls calls={recentCalls ?? []} />
        </div>
      </div>
    </div>
  );
}
