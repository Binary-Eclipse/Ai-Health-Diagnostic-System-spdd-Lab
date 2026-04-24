// src/app/(Dashboard)/layout.js
export default function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      {/* Your Dashboard Sidebar */}
      <aside className="w-64 bg-slate-900 text-white">
        <nav>Dashboard Nav</nav>
      </aside>

      {/* The Dashboard Page Content */}
      <main className="flex-1 p-8 bg-gray-50">
        {children}
      </main>
    </div>
  );
}