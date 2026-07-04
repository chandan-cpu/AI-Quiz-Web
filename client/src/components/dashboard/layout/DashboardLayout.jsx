import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

const DashboardLayout = ({ children, activeItem, onSelectItem, user, onLogout, notificationCount }) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-[#0b0a10]">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((c) => !c)}
        activeItem={activeItem}
        onSelectItem={(key) => {
          onSelectItem(key);
          setMobileOpen(false);
        }}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onLogout={onLogout}
      />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Navbar
          onOpenMobileSidebar={() => setMobileOpen(true)}
          user={user}
          notificationCount={notificationCount}
          onLogout={onLogout}
        />

        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8">{children}</main>

        <Footer />
      </div>
    </div>
  );
};

export default DashboardLayout;
