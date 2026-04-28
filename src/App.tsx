/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GitHubConnect } from "./components/GitHubConnect";
import { AuthProvider, useAuth } from "./lib/auth-context";
import { motion } from "motion/react";
import { Globe, Heart, Sparkles } from "lucide-react";

function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#fafafa] selection:bg-black selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-black text-white transition-transform group-hover:rotate-12">
              <Globe size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight text-zinc-900">aisapp.</span>
          </div>
          <GitHubConnect />
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex min-h-screen flex-col items-center justify-center px-6 pt-16">
        <div className="w-full max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8 flex justify-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-zinc-600 border border-zinc-200">
              <Sparkles size={12} />
              Simple & Elegant
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 text-6xl font-black tracking-tighter text-zinc-900 sm:text-8xl"
          >
            Hello <span className="text-zinc-400">World</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto max-w-2xl text-lg text-zinc-500 sm:text-xl leading-relaxed"
          >
            {user ? (
              <>
                Connections established. Welcome back, <span className="font-semibold text-black">{user.name || user.login}</span>. 
                Your GitHub account is now securely linked to our platform.
              </>
            ) : (
              "Welcome to the start of something beautiful. Connect your GitHub account to transform this simple hello into a personalized experience."
            )}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 flex justify-center gap-4"
          >
            <div className="h-px w-24 self-center bg-zinc-200" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-400 shadow-sm transition-colors hover:border-zinc-300 hover:text-rose-500 cursor-default">
              <Heart size={18} fill="currentColor" className="opacity-20" />
            </div>
            <div className="h-px w-24 self-center bg-zinc-200" />
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="absolute bottom-10 left-0 right-0 flex justify-center py-4">
        <p className="text-xs uppercase tracking-[0.2em] font-medium text-zinc-400">
          Built with precision &bull; 2026
        </p>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Home />
    </AuthProvider>
  );
}
