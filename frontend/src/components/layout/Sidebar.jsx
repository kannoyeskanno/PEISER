import {
  LayoutDashboard,
  Users,
  BriefcaseBusiness,
  ClipboardList,
  Handshake,
  CalendarDays,
  FileBarChart,
  UserCog,
  Settings,
  X,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "OVERVIEW",
    items: [{ name: "Dashboard", path: "/dashboard", icon: LayoutDashboard }],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Client Profiling", path: "/clients", icon: Users },
      { name: "PESO Programs", path: "/programs", icon: BriefcaseBusiness },
      // { name: "Enrollments", path: "/enrollments", icon: ClipboardList },
      { name: "Employment Services", path: "/employment", icon: Handshake },
      // {
      //   name: "Job Fairs & Activities",
      //   path: "/job-fairs",
      //   icon: CalendarDays,
      // },
    ],
  },
  {
    title: "ADMINISTRATION",
    items: [
      { name: "Reports & Analytics", path: "/reports", icon: FileBarChart },
      { name: "User Management", path: "/users", icon: UserCog },
      { name: "System Settings", path: "/settings", icon: Settings },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/peso-logo.png"
              alt="PEISER Logo"
              className="h-11 w-11 shrink-0 object-contain"
            />

            <div className="min-w-0">
              <h1 className="text-lg font-extrabold tracking-[0.08em] text-peso-900">
                PEISER
              </h1>
              <p className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-[1.3px] text-slate-400">
                PESO Management System
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
          {navigation.map((group) => (
            <div key={group.title}>
              <p className="mb-3 px-3 text-[10px] font-bold tracking-[1.5px] text-slate-400">
                {group.title}
              </p>

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                          isActive
                            ? "bg-peso-50 text-peso-700"
                            : "text-slate-500 hover:bg-slate-50 hover:text-peso-700"
                        }`
                      }
                    >
                      <Icon size={18} strokeWidth={1.8} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wide text-peso-900">
                PEISER
              </p>
              <span className="rounded bg-peso-100 px-2 py-1 text-[9px] font-semibold text-peso-700">
                v1.0.0
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-400">
              Public Employment Service
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
