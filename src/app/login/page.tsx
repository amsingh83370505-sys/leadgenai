"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Target, Quote, Loader2 } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(error.message);
      setIsLoading(false);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Abstract Design Section */}
      <div className="relative hidden w-0 flex-1 lg:block bg-neutral-100 dark:bg-neutral-900 border-r border-border">
        <div className="absolute inset-0 flex flex-col justify-center px-16 z-10">
          <div className="h-12 w-12 bg-foreground text-background flex items-center justify-center rounded-xl mb-8 shadow-sm">
            <Target className="h-6 w-6" />
          </div>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-foreground">
            Revenue Pilot <br/> Secure Access
          </h2>
          <p className="mt-6 text-xl text-neutral-500 max-w-lg font-normal leading-relaxed">
            Deploy intelligent execution workflows and predict your revenue. 
          </p>
          <div className="mt-16 flex items-center gap-4 border-l-2 border-foreground pl-6">
             <Quote className="h-5 w-5 text-neutral-400 flex-shrink-0" />
             <p className="text-sm italic text-neutral-500 font-medium">"The most robust infrastructure we've ever scaled with." - Partner Agency</p>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="lg:hidden flex items-center justify-center mb-10">
             <div className="h-10 w-10 bg-foreground text-background flex items-center justify-center rounded-lg shadow-sm">
               <Target className="h-5 w-5" />
             </div>
          </div>
          <div>
            <h2 className="mt-8 text-2xl font-bold tracking-tight text-foreground uppercase">
              Client Portal
            </h2>
            <p className="mt-2 text-sm text-neutral-500">
              Need workspace access?{" "}
              <Link href="/register" className="font-semibold text-foreground hover:opacity-80 transition-opacity">
                Contact Administrator
              </Link>
            </p>
          </div>

          <div className="mt-10">
            <div>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium leading-6 text-foreground">
                    Email address
                  </label>
                  <div className="mt-2 text-foreground">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@agency.com"
                      className="block w-full rounded-md border border-border bg-background py-2.5 shadow-sm placeholder:text-neutral-400 focus:ring-2 focus:ring-foreground sm:text-sm sm:leading-6 px-4 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium leading-6 text-foreground relative">
                    Password
                    <a href="#" className="absolute right-0 font-semibold text-neutral-500 hover:text-foreground text-sm transition-colors">
                        Forgot password?
                    </a>
                  </label>
                  <div className="mt-2 text-foreground">
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="block w-full rounded-md border border-border bg-background py-2.5 shadow-sm placeholder:text-neutral-400 focus:ring-2 focus:ring-foreground sm:text-sm sm:leading-6 px-4 transition-all"
                    />
                  </div>
                </div>

                {errorMsg && (
                   <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm rounded-md font-medium">
                      {errorMsg}
                   </div>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex w-full items-center justify-center gap-2 rounded-md bg-foreground text-background px-3 py-2.5 text-sm font-semibold leading-6 shadow-sm hover:opacity-90 transition-opacity disabled:opacity-75"
                  >
                    {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                    {isLoading ? "Authenticating..." : "Initialize Session"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
