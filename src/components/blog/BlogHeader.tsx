"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { BlogLink } from "@/components/blog/BlogLink";
import { site } from "@/lib/site";

const subscribe = () => () => {};

// The portfolio is the same site minus the "blog." prefix: mdk0.tech from blog.mdk0.tech,
// localhost:3000 from blog.localhost:3000. On the main site (/blog) it is just "/".
function mainSiteUrl() {
  const { protocol, host } = window.location;
  return host.startsWith("blog.") ? `${protocol}//${host.slice("blog.".length)}/` : "/";
}

export function BlogHeader() {
  const { theme, toggleTheme } = useTheme();
  const home = useSyncExternalStore(subscribe, mainSiteUrl, () => "/");
  const nextTheme = theme === "dark" ? "light" : "dark";

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="page flex h-(--nav-h) items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <a href={home} className="flex shrink-0 items-center gap-3 font-display text-lg font-bold whitespace-nowrap text-ink">
            <span
              aria-hidden="true"
              className="icon h-8 w-[1.53rem]"
              style={{ "--icon": "url(/logo.png)" } as React.CSSProperties}
            />
            {site.handle}
          </a>
          <span aria-hidden="true" className="h-5 w-px bg-rule" />
          <BlogLink className="font-display text-lg font-semibold text-muted transition-colors hover:text-ink">
            Blog
          </BlogLink>
        </div>

        <div className="flex items-center gap-2">
          <a href={home} className="hidden px-3 text-base text-muted transition-colors hover:text-ink sm:inline">
            Portfolio
          </a>
          <button
            type="button"
            onClick={(e) => {
              const box = e.currentTarget.getBoundingClientRect();
              toggleTheme({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
            }}
            aria-label={`Switch to ${nextTheme} theme`}
            className="flex size-10 cursor-pointer items-center justify-center text-muted transition-colors hover:text-ink"
          >
            {theme === "dark" ? <Sun className="size-5" aria-hidden="true" /> : <Moon className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
