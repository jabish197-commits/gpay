import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import "./MainLayout.css";

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const openSidebar = () => setSidebarOpen(true);
  const closeSidebar = () => setSidebarOpen(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeSidebar();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [sidebarOpen]);

  return (
    <div className="main-layout">
      <div className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`} onClick={closeSidebar} />
      <div className={`sidebar-container ${sidebarOpen ? "open" : ""}`}>
        <Sidebar isOpen={sidebarOpen} onClose={closeSidebar} />
      </div>
      <div className="layout-content">
        <Navbar openSidebar={openSidebar} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;
