// src/components/layout/Navbar.jsx
const Navbar = () => (
  <header className="bg-white ml-1 mt-2 rounded bg-slate-100 shadow sticky top-0 z-10 p-4">
    <div className="max-w-7xl mx-auto flex justify-between items-center">
      <h2 className="text-lg font-semibold text-slate-800">Admin Dashboard</h2>
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-600">Admin</span>
        <img src="/favicon.ico" alt="avatar" className="w-8 h-8 rounded" />
      </div>
    </div>
  </header>
);

export default Navbar;
