"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";
import { NAV_ITEMS, NAV_SECTIONS } from "./navConfig";
import {
  BloomLogoMark,
  CloseIcon,
  MenuIcon,
  SidebarToggleIcon,
} from "./NavIcons";

interface SidebarContentProps {
  collapsed: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
  showCloseButton?: boolean;
  onClose?: () => void;
}

function SidebarContent({
  collapsed,
  onToggleCollapse,
  onNavigate,
  showCloseButton = false,
  onClose,
}: SidebarContentProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col bg-cream">
      {/* Brand header */}
      <div
        className={cn(
          "flex h-20 shrink-0 items-center border-b border-border/80 px-4",
          collapsed ? "justify-center" : "justify-between px-5"
        )}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          title="BLOOM"
          className={cn(
            "group flex items-center gap-3 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]",
            collapsed && "justify-center"
          )}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-muted-green/45 bg-pale-sage text-forest shadow-soft transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105">
            <BloomLogoMark />
          </span>

          {!collapsed && (
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl tracking-[0.04em] text-forest">
                BLOOM
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.14em] text-foreground-subtle uppercase">
                Botanical Space
              </span>
            </span>
          )}
        </Link>

        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-foreground-muted transition-colors hover:bg-pale-sage hover:text-forest focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            <CloseIcon />
          </button>
        )}

        {!showCloseButton && !collapsed && onToggleCollapse && (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl text-foreground-subtle transition-colors hover:bg-pale-sage/80 hover:text-forest focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            <SidebarToggleIcon collapsed={false} className="h-[17px] w-[17px]" />
          </button>
        )}
      </div>

      {/* Expand toggle when collapsed */}
      {!showCloseButton && collapsed && onToggleCollapse && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-foreground-subtle transition-colors hover:bg-pale-sage/80 hover:text-forest focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
          >
            <SidebarToggleIcon collapsed className="h-[17px] w-[17px]" />
          </button>
        </div>
      )}

      {/* Navigation */}
      <nav
        aria-label="Primary navigation"
        className={cn(
          "flex-1 overflow-y-auto py-5",
          collapsed ? "px-3" : "px-3.5"
        )}
      >
        <div className="flex flex-col gap-5">
          {NAV_SECTIONS.map((section, sectionIdx) => {
            const items = NAV_ITEMS.filter(
              (item) => item.section === section.id
            );

            return (
              <div key={section.id} className="flex flex-col gap-1">
                {collapsed ? (
                  sectionIdx > 0 && (
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-2 h-px w-7 bg-border"
                    />
                  )
                ) : (
                  <p className="mb-1.5 px-3 text-[10px] font-medium tracking-[0.14em] text-foreground-subtle uppercase">
                    {section.title}
                  </p>
                )}

                {items.map((item) => {
                  const Icon = item.icon;
                  const isActive =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={onNavigate}
                      title={collapsed ? item.label : undefined}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "group relative flex items-center rounded-2xl text-sm font-medium transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]",
                        collapsed
                          ? "mx-auto h-11 w-11 justify-center"
                          : "h-10 gap-3 px-3",
                        isActive
                          ? "bg-pale-sage text-forest shadow-[inset_0_0_0_1px_rgba(169,187,162,0.45)]"
                          : "text-foreground-muted hover:bg-pale-sage/55 hover:text-forest"
                      )}
                    >
                      {/* Sage green active indicator */}
                      {isActive && !collapsed && (
                        <span
                          aria-hidden="true"
                          className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-sage"
                        />
                      )}

                      {isActive && collapsed && (
                        <span
                          aria-hidden="true"
                          className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-sage"
                        />
                      )}

                      <Icon
                        className={cn(
                          "h-[18px] w-[18px] shrink-0 transition-colors duration-200",
                          isActive
                            ? "text-sage"
                            : "text-foreground-subtle group-hover:text-sage"
                        )}
                      />

                      {!collapsed && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            );
          })}
        </div>
      </nav>

      {/* Profile section */}
      <div
        className={cn(
          "shrink-0 border-t border-border/80 p-3.5",
          collapsed && "flex justify-center p-3"
        )}
      >
        <Link
          href="/settings"
          onClick={onNavigate}
          title={collapsed ? "Aria Lin · Profile & Settings" : undefined}
          className={cn(
            "group flex items-center rounded-2xl border border-transparent transition-all duration-200 hover:border-border hover:bg-surface",
            "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]",
            collapsed ? "h-11 w-11 justify-center p-0" : "gap-3 p-2.5"
          )}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blush bg-blush/80 font-serif text-sm text-forest"
          >
            A
          </span>

          {!collapsed && (
            <>
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-sm font-medium text-forest">
                  Aria Lin
                </span>
                <span className="mt-0.5 block truncate text-xs text-foreground-muted">
                  Level 1 · Seedling
                </span>
              </span>
              <span
                aria-hidden="true"
                className="text-xs text-foreground-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-sage"
              >
                →
              </span>
            </>
          )}
        </Link>
      </div>
    </div>
  );
}

export function AppSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border/80 bg-cream/95 px-4 backdrop-blur-sm lg:hidden">
        <Link
          href="/dashboard"
          className="flex items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-muted-green/45 bg-pale-sage text-forest">
            <BloomLogoMark className="h-[18px] w-[18px]" />
          </span>
          <span className="font-serif text-lg tracking-[0.04em] text-forest">
            BLOOM
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-forest transition-colors hover:bg-pale-sage focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[var(--ring)]"
        >
          <MenuIcon />
        </button>
      </header>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="animate-bloom-fade fixed inset-0 bg-forest/30 backdrop-blur-[4px]"
          />
          <aside className="fixed inset-y-0 left-0 z-10 w-[280px] max-w-[85vw] border-r border-border bg-cream shadow-modal">
            <SidebarContent
              collapsed={false}
              showCloseButton
              onClose={() => setMobileOpen(false)}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Desktop collapsible sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 border-r border-border/80 bg-cream transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block",
          collapsed ? "w-[80px]" : "w-[264px]"
        )}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />
      </aside>
    </>
  );
}
