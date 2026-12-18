"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type Tab = { href: string; label: string; count?: number };

export function JobTabs({
  jobId,
  role,
  counts,
  showProgress = false,
}: {
  jobId: string;
  role: "owner" | "contractor";
  counts: { items: number; bids: number };
  showProgress?: boolean;
}) {
  const pathname = usePathname();
  const base = `/jobs/${jobId}`;
  const tabs: Tab[] =
    role === "contractor"
      ? [
          { href: base, label: "Work list", count: counts.items },
          { href: `${base}/bids`, label: "Sub-contractors", count: counts.bids },
          { href: `${base}/compare`, label: "Compare & award" },
          { href: `${base}/quote`, label: "Client quote" },
          ...(showProgress ? [{ href: `${base}/progress`, label: "Progress" }] : []),
        ]
      : [
          { href: base, label: "Work list", count: counts.items },
          { href: `${base}/quote`, label: "Quote" },
          ...(showProgress ? [{ href: `${base}/progress`, label: "Progress" }] : []),
        ];

  return (
    <nav className="mt-7 flex flex-wrap gap-2 sm:flex-nowrap sm:gap-7 sm:border-b sm:border-border" aria-label="Job sections">
      {tabs.map(({ href, label, count }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition sm:-mb-px sm:rounded-none sm:border-0 sm:border-b-2 sm:px-0.5 sm:py-3 ${
              active
                ? "border-hero bg-hero text-hero-num sm:border-foreground sm:bg-transparent sm:text-foreground"
                : "border-border-strong bg-surface text-muted hover:text-foreground sm:border-transparent sm:bg-transparent"
            }`}
          >
            {label}
            {count ? (
              <span
                className={`num rounded-full border px-2 text-xs ${
                  active ? "border-brand-line bg-brand text-brand-fg" : "border-border bg-surface text-muted"
                }`}
              >
                {count}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
