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
  Building2,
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
      { name: "Programs", path: "/programs", icon: BriefcaseBusiness },
      { name: "Enrollments", path: "/enrollments", icon: ClipboardList },
      { name: "Employment Services", path: "/employment", icon: Handshake },
      {
        name: "Job Fairs & Activities",
        path: "/job-fairs",
        icon: CalendarDays,
      },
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
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-peso-700 text-white">
              <Building2 size={22} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight text-peso-900">
                PESO-MIS
              </h1>
              <p className="text-[10px] font-medium uppercase tracking-[1.5px] text-slate-400">
                Management System
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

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

        <div className="border-t border-slate-100 p-4">
          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs font-semibold text-slate-700">PESO-MIS</p>
            <p className="mt-1 text-[11px] text-slate-400">Version 1.0.0</p>
          </div>
        </div>
      </aside>
    </>
  );
}
