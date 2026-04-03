import Link from "next/link";
import { ArrowRight, BarChart3, Target, Users2, Workflow, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function PremiumLandingPage() {
  return (
    <div className="min-h-screen bg-background selection:bg-neutral-800 selection:text-white">
      {/* Background Subtle Gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neutral-100 dark:bg-white/5 opacity-50 blur-[120px] rounded-full"></div>
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-5 mx-auto max-w-7xl">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-foreground text-background flex items-center justify-center rounded-lg shadow-sm">
            <Target className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">Revenue Pilot</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-neutral-500 dark:text-neutral-400">
          <a href="#platform" className="hover:text-foreground transition-colors">Platform</a>
          <a href="#results" className="hover:text-foreground transition-colors">Client Outcomes</a>
          <a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-neutral-500 hover:text-foreground transition-colors">
            Sign In
          </Link>
          <Link href="/register">
            <button className="bg-foreground text-background px-5 py-2.5 rounded-full text-sm font-medium shadow-sm hover:scale-105 transition-transform active:scale-95 flex items-center gap-2">
              Start Free Trial <ArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center pt-32 pb-24 px-6 text-center max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/5 border border-border text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-8 shadow-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Supabase Infrastructure Now Live
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-foreground mb-6 leading-[1.1]">
          Predictable Revenue.<br />
          <span className="text-neutral-400 dark:text-neutral-500">Engineered for Scale.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-neutral-500 dark:text-neutral-400 max-w-2xl mb-10 leading-relaxed">
          The autonomous system designed to identify high-intent prospects, orchestrate personalized outreach, and deliver qualified appointments directly into your pipeline.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-foreground text-background px-8 py-4 text-base font-medium shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all">
             Request Enterprise Demo <ArrowRight className="h-4 w-4" />
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full bg-white dark:bg-neutral-900 text-foreground border border-border px-8 py-4 text-base font-medium shadow-sm hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all">
             View Client Results
          </button>
        </div>

        {/* Dashboard Preview Presentation */}
        <div className="mt-24 w-full relative">
          <div className="relative rounded-2xl border border-border bg-white dark:bg-[#0a0a0a] shadow-2xl overflow-hidden p-2">
            <div className="rounded-xl border border-border/50 bg-neutral-50/50 dark:bg-neutral-900/50 p-6 md:p-10">
              
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-foreground font-semibold text-lg flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-neutral-400" /> Pipeline Overview
                  </h3>
                  <p className="text-neutral-500 text-sm mt-1">Real-time metrics for current quarter</p>
                </div>
                <div className="px-3 py-1 rounded-md bg-green-500/10 text-green-600 dark:text-green-400 text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Healthy
                </div>
              </div>

              {/* Data Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-neutral-900 border border-border rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-8 w-8 rounded-md bg-blue-500/10 flex items-center justify-center">
                      <Target className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-sm font-medium text-neutral-500">Qualified Leads</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground">1,248</div>
                  <div className="text-sm text-green-600 mt-2 flex items-center gap-1 font-medium">
                    +12.5% <span className="text-neutral-500 font-normal">from last month</span>
                  </div>
                </div>
                
                <div className="bg-white dark:bg-neutral-900 border border-border rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-8 w-8 rounded-md bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                      <Users2 className="h-4 w-4 text-neutral-600 dark:text-neutral-300" />
                    </div>
                    <span className="text-sm font-medium text-neutral-500">Appointments Setup</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground">312</div>
                  <div className="text-sm text-green-600 mt-2 flex items-center gap-1 font-medium">
                    +8.2% <span className="text-neutral-500 font-normal">from last month</span>
                  </div>
                </div>

                <div className="bg-white dark:bg-neutral-900 border border-border rounded-xl p-6 shadow-sm ring-1 ring-foreground/5">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-8 w-8 rounded-md bg-green-500/10 flex items-center justify-center">
                      <ShieldCheck className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <span className="text-sm font-medium text-neutral-500">Projected Value</span>
                  </div>
                  <div className="text-3xl font-bold text-foreground">$842k</div>
                  <div className="text-sm text-green-600 mt-2 flex items-center gap-1 font-medium">
                    Target Exceeded <span className="text-neutral-500 font-normal">by 14%</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* Footer CTA */}
      <section className="border-t border-border mt-20">
        <div className="max-w-5xl mx-auto py-24 px-6 text-center">
           <Workflow className="h-12 w-12 text-neutral-300 dark:text-neutral-600 mx-auto mb-6" />
           <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Ready to operationalize your growth?</h2>
           <p className="text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto mb-10 text-lg">
             Join leading agencies and enterprise teams who rely on Revenue Pilot's infrastructure to scale their operations securely.
           </p>
           
           <button className="rounded-full bg-foreground text-background px-8 py-3.5 text-sm font-medium shadow-md hover:scale-105 active:scale-95 transition-all inline-flex items-center gap-2">
             Start Your Implementation <ArrowRight className="h-4 w-4" />
           </button>
        </div>
      </section>

    </div>
  );
}

