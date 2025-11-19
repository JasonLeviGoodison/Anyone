"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { CyclingText } from "@/components/cycling-text";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitted(true);
    setIsLoading(false);
    setEmail("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-neutral-50 to-white">
      {/* <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold tracking-tight">Anyone</span>
          </div>
        </div>
      </nav> */}

      <main className="container mx-auto px-6 pt-32 pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neutral-900 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-neutral-900"></span>
              </span>
              Coming Soon
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl font-bold tracking-tight text-neutral-900 sm:text-6xl md:text-7xl">
                All in one platform for <br />
                <span className="bg-gradient-to-r from-neutral-900 to-neutral-600 bg-clip-text text-transparent">
                  Solopreneurs
                </span>
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-neutral-600 sm:text-xl">
                Anyone can <CyclingText words={["Code", "Advertise", "Sell", "Create"]} />.
              </p>
            </div>

            <div className="mx-auto max-w-md space-y-4">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12 flex-1 border-neutral-300 bg-white text-base shadow-sm focus-visible:ring-neutral-900"
                    />
                    <Button
                      type="submit"
                      disabled={isLoading}
                      className="h-12 gap-2 bg-neutral-900 px-6 text-base font-medium shadow-sm hover:bg-neutral-800"
                    >
                      {isLoading ? (
                        "Joining..."
                      ) : (
                        <>
                          Join Waitlist
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="text-sm text-neutral-500">Be the first to know when we launch</p>
                </form>
              ) : (
                <div className="rounded-lg border border-green-200 bg-green-50 p-6 shadow-sm">
                  <div className="flex items-center justify-center gap-3">
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                    <p className="text-lg font-medium text-green-900">You're on the list!</p>
                  </div>
                  <p className="mt-2 text-sm text-green-700">
                    We'll notify you when Anyone launches.
                  </p>
                </div>
              )}
            </div>

            <div className="pt-16">
              <div className="mb-8 text-center">
                <h2 className="text-2xl font-semibold text-neutral-900">
                  Everything you need in one platform
                </h2>
              </div>
              <div className="mx-auto grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex flex-col items-center text-center rounded-lg border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-neutral-900">Launch Your Business</h3>
                  <p className="text-sm text-neutral-600">
                    SaaS products, courses, coaching programs, and communities - all in one place
                  </p>
                </div>

                <div className="flex flex-col items-center text-center rounded-lg border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-neutral-900">Payments</h3>
                  <p className="text-sm text-neutral-600">
                    Accept payments seamlessly with built-in payment processing
                  </p>
                </div>

                <div className="flex flex-col items-center text-center rounded-lg border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-neutral-900">User Management</h3>
                  <p className="text-sm text-neutral-600">
                    Manage your customers and members with powerful CRM tools
                  </p>
                </div>

                <div className="flex flex-col items-center text-center rounded-lg border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-neutral-900">Email Marketing</h3>
                  <p className="text-sm text-neutral-600">
                    Engage your audience with powerful email campaigns and automation
                  </p>
                </div>

                <div className="flex flex-col items-center text-center rounded-lg border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-neutral-900">
                    Ad Generation & Management
                  </h3>
                  <p className="text-sm text-neutral-600">
                    Create and run Facebook and Google ads without the complexity
                  </p>
                </div>

                <div className="flex flex-col items-center text-center rounded-lg border border-neutral-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-neutral-900">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="mb-2 font-semibold text-neutral-900">Accounting & Formation</h3>
                  <p className="text-sm text-neutral-600">
                    Handle your books and set up your company with integrated tools
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-neutral-200 bg-white">
        <div className="container mx-auto px-6 py-8">
          <p className="text-center text-sm text-neutral-500">
            © 2025 Anyone. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
