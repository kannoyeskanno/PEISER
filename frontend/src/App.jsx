import { Navigate, Route, Routes } from "react-router-dom";

import AppLayout from "./components/layout/AppLayout";

import DashboardPage from "./features/dashboard/DashboardPage";
import ClientsPage from "./features/clients/ClientsPage";
import ClientDetailsPage from "./features/clients/pages/ClientDetailsPage";
import ProgramsPage from "./features/programs/pages/ProgramsPage";
import EmploymentPage from "./features/employment/pages/EmploymentPage";

import ProgramDetailsPage from "./features/programs/pages/ProgramDetailsPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/clients" element={<ClientsPage />} />

        <Route path="/clients/:id" element={<ClientDetailsPage />} />
        <Route path="/programs" element={<ProgramsPage />} />

        <Route path="/employment" element={<EmploymentPage />} />
        <Route path="/programs/:programId" element={<ProgramDetailsPage />} />
        <Route
          path="/job-fairs"
          element={<Placeholder title="Job Fairs & Activities" />}
        />
        <Route
          path="/reports"
          element={<Placeholder title="Reports & Analytics" />}
        />
        <Route
          path="/users"
          element={<Placeholder title="User Management" />}
        />
        <Route
          path="/settings"
          element={<Placeholder title="System Settings" />}
        />
      </Route>
    </Routes>
  );
}

function Placeholder({ title }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-8">
      <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">
        This module is under development.
      </p>
    </div>
  );
}
