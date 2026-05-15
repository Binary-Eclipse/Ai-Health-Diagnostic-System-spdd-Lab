import Sidebar from "../Components/Dashboard/sidebar";

export default function DashboardLayout({ children }) {
  return (
    <Sidebar>
      {children}
    </Sidebar>
  );
}