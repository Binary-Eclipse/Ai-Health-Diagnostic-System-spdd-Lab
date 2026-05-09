import Sidebar from "../Components/Dashboard/sidebar";



export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-[100dvh] bg-gray-50 overflow-hidden">

   
      <Sidebar />

   
      <main className="flex-1  p-4 md:p-6 overflow-y-auto">
        {children}
      </main>

    </div>
  );
}