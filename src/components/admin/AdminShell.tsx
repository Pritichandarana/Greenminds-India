"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Image as ImageIcon,
  Inbox,
  Mail,
  Award,
  Briefcase,
  PanelsTopLeft,
  Settings,
  ScrollText,
  UserRound,
  LogOut,
  Menu,
  X,
  Leaf,
  ChevronRight,
} from "lucide-react";
import { logoutAction } from "@/lib/actions/auth";
import { ToastProvider } from "@/components/admin/toast";

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

const NAV_CONTENT: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: <LayoutDashboard size={17} /> },
  { label: "Blogs", href: "/admin/blogs", icon: <FileText size={17} /> },
  { label: "Categories", href: "/admin/categories", icon: <FolderTree size={17} /> },
  { label: "Media", href: "/admin/media", icon: <ImageIcon size={17} /> },
];

const NAV_INBOX: NavItem[] = [
  { label: "Enquiries", href: "/admin/enquiries", icon: <Inbox size={17} /> },
  { label: "Subscribers", href: "/admin/subscribers", icon: <Mail size={17} /> },
];

const NAV_SITE: NavItem[] = [
  { label: "Certificates", href: "/admin/certificates", icon: <Award size={17} /> },
  { label: "Services", href: "/admin/services", icon: <Briefcase size={17} /> },
  { label: "Page Content", href: "/admin/content", icon: <PanelsTopLeft size={17} /> },
  { label: "Settings", href: "/admin/settings", icon: <Settings size={17} /> },
];

const NAV_SYSTEM: NavItem[] = [
  { label: "Audit Logs", href: "/admin/audit-logs", icon: <ScrollText size={17} /> },
  { label: "Profile", href: "/admin/profile", icon: <UserRound size={17} /> },
];

const BREADCRUMB_LABELS: Record<string, string> = {
  admin: "Dashboard",
  blogs: "Blogs",
  new: "New",
  edit: "Edit",
  preview: "Preview",
  categories: "Categories",
  media: "Media",
  enquiries: "Enquiries",
  subscribers: "Subscribers",
  certificates: "Certificates",
  services: "Services",
  content: "Page Content",
  settings: "Settings",
  profile: "Profile",
  "audit-logs": "Audit Logs",
};

function useBreadcrumbs(pathname: string): { label: string; href: string }[] {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];
  let href = "";
  for (const segment of segments) {
    href += `/${segment}`;
    const label = BREADCRUMB_LABELS[segment];
    if (label) crumbs.push({ label, href });
  }
  return crumbs;
}

export default function AdminShell({
  adminName,
  children,
}: {
  adminName: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/admin";
  const [drawerOpen, setDrawerOpen] = useState(false);
  const crumbs = useBreadcrumbs(pathname);
  const currentTitle = crumbs.at(-1)?.label ?? "Dashboard";

  // Close the mobile drawer on navigation. Adjusting state during render
  // (rather than in an effect) avoids an extra commit — see
  // https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setDrawerOpen(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const renderNav = (items: NavItem[]) =>
    items.map((item) => (
      <Link
        key={item.href}
        href={item.href}
        className={`adm-nav-link ${isActive(item.href) ? "active" : ""}`}
        aria-current={isActive(item.href) ? "page" : undefined}
      >
        {item.icon}
        {item.label}
      </Link>
    ));

  return (
    <ToastProvider>
      <div className="adm-shell">
        {drawerOpen && (
          <button
            className="adm-overlay"
            aria-label="Close navigation"
            onClick={() => setDrawerOpen(false)}
          />
        )}

        <aside
          className={`adm-sidebar ${drawerOpen ? "open" : ""}`}
          aria-label="Admin navigation"
        >
          <div className="adm-sidebar-brand">
            <span className="brand-badge" aria-hidden>
              <Leaf size={18} />
            </span>
            <div>
              <span className="brand-name">Green Minds</span>
              <span className="brand-sub">Admin Panel</span>
            </div>
          </div>

          <nav className="adm-nav">
            <span className="adm-nav-label">Content</span>
            {renderNav(NAV_CONTENT)}
            <span className="adm-nav-label">Inbox</span>
            {renderNav(NAV_INBOX)}
            <span className="adm-nav-label">Website</span>
            {renderNav(NAV_SITE)}
            <span className="adm-nav-label">System</span>
            {renderNav(NAV_SYSTEM)}
          </nav>

          <div className="adm-sidebar-footer">
            <form action={logoutAction}>
              <button
                type="submit"
                className="adm-nav-link"
                style={{ width: "100%", background: "transparent", border: "none" }}
              >
                <LogOut size={17} />
                Logout
              </button>
            </form>
          </div>
        </aside>

        <div className="adm-main">
          <header className="adm-topbar">
            <button
              className="adm-menu-btn"
              onClick={() => setDrawerOpen(!drawerOpen)}
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={drawerOpen}
            >
              {drawerOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
            <span className="topbar-title">{currentTitle}</span>
            <div className="adm-topbar-user">
              <span className="user-chip">
                <span className="user-avatar" aria-hidden>
                  {adminName.charAt(0).toUpperCase()}
                </span>
                <span>{adminName}</span>
              </span>
            </div>
          </header>

          <main className="adm-content" id="admin-content">
            {crumbs.length > 1 && (
              <nav className="adm-breadcrumbs" aria-label="Breadcrumb">
                {crumbs.map((crumb, idx) => (
                  <React.Fragment key={crumb.href}>
                    {idx > 0 && <ChevronRight size={12} aria-hidden />}
                    {idx < crumbs.length - 1 ? (
                      <Link href={crumb.href}>{crumb.label}</Link>
                    ) : (
                      <span aria-current="page">{crumb.label}</span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}
            {children}
          </main>
        </div>
      </div>
    </ToastProvider>
  );
}
