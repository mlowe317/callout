import { createClient } from "@/lib/supabase/server";
import { Building2, Mail } from "lucide-react";
import Link from "next/link";

export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="p-8 max-w-2xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Account</h1>
        <p className="text-slate-400 mt-1">Manage your account settings</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
        <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wide mb-4">Profile</h2>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-purple-500/20 rounded-full flex items-center justify-center text-xl font-bold text-purple-300 uppercase">
            {user!.email?.[0]}
          </div>
          <div>
            <div className="flex items-center gap-2 text-white font-medium">
              <Mail className="w-4 h-4 text-slate-400" />
              {user!.email}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Member since {new Date(user!.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center shrink-0">
            <Building2 className="w-5 h-5 text-purple-400" />
          </div>
          <div className="flex-1">
            <h2 className="font-semibold text-white mb-1">Enterprise Plan</h2>
            <p className="text-sm text-slate-400 mb-4 leading-relaxed">
              Need higher call volumes, custom integrations, dedicated support, or a tailored SLA? Contact us about an enterprise plan.
            </p>
            <Link
              href="/enterprise"
              className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
            >
              <Building2 className="w-4 h-4" />
              Submit Enterprise Inquiry
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
