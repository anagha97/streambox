// pages/auth/signup.tsx
import React, { useState } from "react";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useAuth } from "@/context/AuthContext";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { signup } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      setIsSubmitting(false);
      return;
    }

    const result = await signup(email, password, name);

    if (result.success) {
      router.push("/");
    } else {
      setError(result.message || "Failed to create account");
    }

    setIsSubmitting(false);
  };

  return (
    <>
      <Head>
        <title>Sign Up - Streambox</title>
      </Head>

      <div className="relative min-h-screen bg-black text-white">
        <div className="absolute inset-0 opacity-60">
          <div className="h-full w-full bg-gradient-to-b from-black via-zinc-900 to-black" />
        </div>

        <main className="relative z-10 min-h-screen pt-20 pb-10 md:pt-24 md:pb-14">
          <div className="mx-auto flex max-w-7xl items-start justify-center px-4 md:px-8 md:items-center">
            <div className="w-full max-w-md animate-in fade-in-50 slide-in-from-bottom-2 duration-300 rounded-lg bg-black/80 p-8 backdrop-blur-sm ring-1 ring-zinc-800 md:p-10">
              <div>
                <h2 className="text-3xl font-bold text-white">Create Account</h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Sign up to start watching amazing content.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-6">
                {error && (
                  <div className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400 ring-1 ring-red-500/20">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-zinc-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 block w-full rounded-lg border-0 bg-zinc-900 px-4 py-3 text-white placeholder-zinc-500 ring-1 ring-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-zinc-300"
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 block w-full rounded-lg border-0 bg-zinc-900 px-4 py-3 text-white placeholder-zinc-500 ring-1 ring-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="password"
                      className="block text-sm font-medium text-zinc-300"
                    >
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      autoComplete="new-password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1 block w-full rounded-lg border-0 bg-zinc-900 px-4 py-3 text-white placeholder-zinc-500 ring-1 ring-zinc-800 focus:outline-none focus:ring-2 focus:ring-red-600"
                      placeholder="••••••••"
                    />
                    <p className="mt-1 text-xs text-zinc-500">
                      Must be at least 6 characters
                    </p>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-lg bg-red-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? "Creating account..." : "Sign Up"}
                </button>

                <div className="text-center text-sm text-zinc-400">
                  Already have an account?{" "}
                  <Link
                    href="/auth/login"
                    className="font-medium text-red-600 hover:text-red-500"
                  >
                    Sign in
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
