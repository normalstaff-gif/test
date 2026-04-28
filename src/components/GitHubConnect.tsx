import { Github, LogOut, ExternalLink, ArrowRight } from "lucide-react";
import { useAuth } from "../lib/auth-context";
import { motion, AnimatePresence } from "motion/react";

export function GitHubConnect() {
  const { user, loading, login, logout } = useAuth();

  if (loading) {
    return (
      <div className="flex animate-pulse items-center space-x-2">
        <div className="h-8 w-8 rounded-full bg-gray-200"></div>
        <div className="h-4 w-24 rounded bg-gray-200"></div>
      </div>
    );
  }

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {!user ? (
          <motion.button
            key="login"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={login}
            className="flex items-center gap-2 rounded-full border border-zinc-800 bg-black px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-900 active:scale-95 active:bg-black"
          >
            <Github size={18} />
            Connect GitHub
            <ArrowRight size={14} className="opacity-50" />
          </motion.button>
        ) : (
          <motion.div
            key="user"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center gap-3 rounded-full border border-zinc-200 bg-white p-1 pr-4 shadow-sm"
          >
            <a 
              href={user.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group relative h-8 w-8 overflow-hidden rounded-full border border-zinc-200"
            >
              <img src={user.avatar_url} alt={user.login} className="h-full w-full object-cover transition-transform group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                <ExternalLink size={12} className="text-white" />
              </div>
            </a>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-semibold text-zinc-900">{user.name || user.login}</span>
              <span className="text-[10px] uppercase tracking-wider text-zinc-500">@{user.login}</span>
            </div>
            <button 
              onClick={logout}
              className="ml-2 rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 transition-colors"
              title="Logout"
            >
              <LogOut size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
