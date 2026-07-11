function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F14] text-white">
      {/* Navbar */}
      <header className="border-b border-gray-800 p-5">
        <h1 className="text-2xl font-bold text-yellow-400">
          DharoHive
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 p-5 text-center text-gray-400">
        © 2026 DharoHive
      </footer>
    </div>
  );
}

export default MainLayout;