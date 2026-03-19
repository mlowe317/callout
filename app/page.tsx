import Link from "next/link";
import { Phone, MessageSquare, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Phone className="w-6 h-6 text-purple-400" />
          <span className="text-xl font-bold">Callout</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/enterprise" className="text-sm text-slate-300 hover:text-white transition-colors">
            Enterprise
          </Link>
          <Link href="/login" className="text-sm text-slate-300 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="bg-purple-600 hover:bg-purple-500 text-white text-sm px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-500/20 border border-purple-500/30 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-8">
          <Zap className="w-3.5 h-3.5" />
          AI-powered outbound calls
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Let AI make your
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            {" "}phone calls
          </span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-12">
          Callout places outbound calls on your behalf. Just provide a phone number
          and instructions — our AI handles the conversation and saves the full transcript.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-lg px-8 py-4 rounded-xl font-semibold transition-colors shadow-lg shadow-purple-900/50"
        >
          <Phone className="w-5 h-5" />
          Start Calling
        </Link>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-24 text-left">
          {[
            {
              icon: Phone,
              title: "Outbound Calls",
              desc: "Dial any US phone number and have AI represent you in the conversation.",
            },
            {
              icon: MessageSquare,
              title: "Full Transcripts",
              desc: "Every call is recorded and transcribed word-for-word, saved to your account.",
            },
            {
              icon: Shield,
              title: "Secure & Private",
              desc: "Your calls and data are protected. Only you can see your call history.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-purple-400" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
