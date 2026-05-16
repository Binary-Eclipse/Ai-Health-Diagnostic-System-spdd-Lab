import Sidebar from "../Components/Dashboard/sidebar";
import { DiagnosticProvider } from "@/lib/DiagnosticContext";

export default function DashboardLayout({ children }) {
  return (
    <DiagnosticProvider>
      <Sidebar>
        {children}
      </Sidebar>
    </DiagnosticProvider>
  );
}