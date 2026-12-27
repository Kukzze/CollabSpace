import { useEffect, type ReactNode } from "react";
import { Link, Outlet } from "react-router-dom";
import { ExternalLink, UserRound } from "lucide-react";
import TopBar from "./TopBar";

export default function AppLayout({ children }: { children?: ReactNode }) {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9ED] text-[#21180F]">
      <TopBar />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {children ?? <Outlet />}
      </main>
      <footer className="border-t border-[#F1DFBD] bg-white px-4 py-4 text-xs text-[#6E6254] sm:px-6">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <a
            href="https://github.com/piyusshhjangid"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-xl px-2.5 py-2 transition hover:bg-[#FFF9ED] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C2410C]/40"
            aria-label="Maintained by piyusshhjangid; open GitHub profile"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F1DFBD] bg-[#FFF9ED] text-[#C2410C] transition group-hover:border-[#C2410C]/30">
              <UserRound className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[10px] text-[#887B6B]">Maintained by</span>
              <span className="mt-0.5 block text-xs font-semibold text-[#3B3025] group-hover:text-[#C2410C]">@piyusshhjangid</span>
            </span>
            <ExternalLink className="ml-1 h-3.5 w-3.5 text-[#A89B8B] transition group-hover:text-[#C2410C]" aria-hidden="true" />
          </a>
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2 pl-2.5 sm:pl-0">
            <Link to="/" className="transition hover:text-[#C2410C]">Architecture</Link>
            <Link to="/context" className="transition hover:text-[#C2410C]">Context</Link>
            <Link to="/issues" className="transition hover:text-[#C2410C]">Issues</Link>
            <Link to="/profile" className="transition hover:text-[#C2410C]">Profile</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
