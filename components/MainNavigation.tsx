import { clsx } from "clsx";
import React from "react";
import { Icon, type IconName } from "./Icon";

export type NavChild = { label: string; id: string };
export type NavItem = {
  id: string;
  label: string;
  icon: IconName;
  children?: NavChild[];
};

export type MainNavigationProps = {
  items: NavItem[];
  activeId?: string;
  onNavigate?: (id: string) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  user?: { name: string; role: string; initial?: string };
  onProfileClick?: () => void;
  logo?: React.ReactNode;
  version?: string;
  className?: string;
};

export const MainNavigation = ({
  items,
  activeId,
  onNavigate,
  collapsed = false,
  onToggleCollapse,
  user,
  onProfileClick,
  logo,
  version = "1.0.0 © 2026 LicenseDb",
  className,
}: MainNavigationProps) => {
  // accordion: only one sub-menu open at a time
  const [openMenu, setOpenMenu] = React.useState<string | null>(null);

  return (
    <div
      className={clsx(
        "flex flex-col justify-between bg-[#220c26] overflow-hidden pt-8 pb-4",
        collapsed ? "w-[72px] px-2 items-center" : "w-[241px] px-4",
        className
      )}
      style={{ minHeight: 640 }}
    >
      {/* Top: logo + nav */}
      <div className="flex flex-col gap-6 w-full">
        {/* Logo + divider */}
        <div className="flex flex-col items-center gap-6 w-full">
          <div className="h-6 flex items-center justify-center text-[#fae2ff] font-semibold">
            {logo ?? (collapsed ? "L" : "LicenseDB")}
          </div>
          <div className="h-px w-full bg-[#c7a2cb] opacity-60" />
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-2 w-full">
          {items.map((item) => {
            const isActive = item.id === activeId;
            const hasChildren = !!item.children?.length;
            const isOpen = openMenu === item.id;

            return (
              <div key={item.id} className="flex flex-col gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (hasChildren && !collapsed) setOpenMenu(isOpen ? null : item.id);
                    onNavigate?.(item.id);
                  }}
                  title={collapsed ? item.label : undefined}
                  className={clsx(
                    "flex items-center gap-2 rounded-[4px] p-2 text-[14px] leading-5 w-[209px] max-w-full text-left transition-colors cursor-pointer",
                    isActive
                      ? "bg-[#74167e] text-white font-medium"
                      : "text-[#fae2ff] font-normal hover:bg-[#571d5e]",
                    collapsed && "w-10 justify-center"
                  )}
                >
                  <Icon name={item.icon} size={24} className="shrink-0" />
                  {!collapsed && (
                    <>
                      <span className="flex-1 min-w-0">{item.label}</span>
                      {hasChildren && (
                        <Icon
                          name={isOpen ? "chevron-down" : "chevron-right"}
                          size={20}
                          className="shrink-0"
                        />
                      )}
                    </>
                  )}
                </button>

                {/* Sub-menu (accordion) */}
                {!collapsed && hasChildren && isOpen && (
                  <div className="flex flex-col">
                    {item.children!.map((child) => (
                      <button
                        key={child.id}
                        type="button"
                        onClick={() => onNavigate?.(child.id)}
                        className={clsx(
                          "flex items-center rounded-[4px] py-2 pl-10 pr-2 text-[14px] leading-5 text-left transition-colors cursor-pointer",
                          child.id === activeId
                            ? "text-white font-medium"
                            : "text-[#fae2ff] hover:bg-[#571d5e]"
                        )}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom: collapse + profile + version */}
      <div className="flex flex-col gap-4 w-full">
        <button
          type="button"
          onClick={onToggleCollapse}
          title="Collapse sidebar"
          className={clsx(
            "flex items-center gap-2 rounded-[4px] p-2 text-[14px] text-[#fae2ff] hover:bg-[#571d5e] cursor-pointer w-[209px] max-w-full",
            collapsed && "w-10 justify-center"
          )}
        >
          <Icon name={collapsed ? "chevron-right" : "chevron-left"} size={24} className="shrink-0" />
          {!collapsed && <span>{collapsed ? "Expand Sidebar" : "Collapse Sidebar"}</span>}
        </button>

        {user && (
          <button
            type="button"
            onClick={onProfileClick}
            className={clsx(
              "flex items-center gap-2 rounded-[4px] bg-[#571d5e] p-4 w-[209px] max-w-full",
              collapsed && "w-10 h-10 p-0 justify-center bg-transparent"
            )}
          >
            <span className="flex items-center justify-center size-10 rounded-full bg-[#220c26] text-white text-[20px] shrink-0">
              {user.initial ?? user.name.charAt(0)}
            </span>
            {!collapsed && (
              <>
                <span className="flex-1 min-w-0 text-left">
                  <span className="block text-[14px] font-semibold text-white truncate">{user.name}</span>
                  <span className="block text-[12px] text-[#fae2ff] truncate">{user.role}</span>
                </span>
                <Icon name="more-vertical" size={20} className="shrink-0 text-[#fae2ff]" />
              </>
            )}
          </button>
        )}

        {!collapsed && (
          <>
            <div className="h-px w-full bg-[#c7a2cb] opacity-60" />
            <p className="text-center text-[12px] leading-4 text-[#c7a2cb]">{version}</p>
          </>
        )}
      </div>
    </div>
  );
};