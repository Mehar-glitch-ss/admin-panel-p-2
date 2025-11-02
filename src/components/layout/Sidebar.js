// src/components/layout/Sidebar.jsx
import { Link } from "react-router-dom";
import { Home, Users, Database } from "lucide-react";

const Sidebar = () => (
  <aside className="w-64  bg-stone-100 text-slate-800 min-h-screen fixed">
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Kipplo Admin</h1>
      <nav className="space-y-2">
        <Link
          to="/"
          className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-800"
        >
          <Home size={16} /> Dashboard
        </Link>
        <Link
          to="/users"
          className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-800"
        >
          <Users size={16} /> Users
        </Link>
        <Link
          to="/enrichments"
          className="flex items-center gap-3 px-3 py-2 rounded hover:bg-slate-800"
        >
          <Database size={16} /> Enrichments
        </Link>
      </nav>
    </div>
  </aside>
);

export default Sidebar;
