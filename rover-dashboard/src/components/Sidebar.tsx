"use client";

import Link from "next/link";

interface NavItem {
  icon: string;
  label: string;
  active?: boolean;
}

const navigationItems: NavItem[] = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "directions_car", label: "Fleet" },
  { icon: "assignment", label: "Rentals" },
  { icon: "build", label: "Maintenance" },
];

const managementItems: NavItem[] = [
  { icon: "group", label: "Customers" },
  { icon: "bar_chart", label: "Reports" },
  { icon: "settings", label: "Settings" },
];

function SidebarSection({
  title,
  items,
}: {
  title: string;
  items: NavItem[];
}) {
  return (
    <div className="flex flex-col">
      <div className="px-4 py-4 text-xs font-semibold tracking-wider text-sidebar-foreground/60 uppercase">
        {title}
      </div>
      {items.map((item) => (
        <Link
          key={item.label}
          href="#"
          className={`flex items-center gap-3 px-4 py-3 mx-4 rounded-lg text-sm transition-colors ${
            item.active
              ? "bg-sidebar-accent text-primary font-medium"
              : "text-sidebar-foreground hover:bg-sidebar-accent/50"
          }`}
        >
          <span className="material-symbols-sharp text-[20px]">
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </div>
  );
}

export default function Sidebar() {
  return (
    <aside className="flex flex-col w-[280px] min-w-[280px] h-full bg-sidebar border-r border-sidebar-border">
      {/* Logo */}
      <div className="flex items-center gap-2 px-8 py-7">
        <div className="w-6 h-6 rounded bg-primary" />
        <span className="text-sm font-bold tracking-widest text-primary uppercase font-mono">
          Lunaris
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col flex-1 gap-2 overflow-y-auto">
        <SidebarSection title="Navigation" items={navigationItems} />
        <SidebarSection title="Management" items={managementItems} />
      </nav>

      {/* User */}
      <div className="flex items-center gap-3 px-8 py-6 border-t border-sidebar-border">
        <div className="w-10 h-10 rounded-full bg-sidebar-accent flex items-center justify-center text-sm font-medium text-sidebar-foreground">
          AC
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-medium text-sidebar-foreground">
            Alex Chen
          </span>
          <span className="text-xs text-muted-foreground">
            alex@roverfleet.io
          </span>
        </div>
      </div>
    </aside>
  );
}
