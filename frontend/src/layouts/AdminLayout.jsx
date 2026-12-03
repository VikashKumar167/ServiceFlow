import React, { useState } from "react";

import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

import "../styles/admin-layout.css";
import Dashboard from "../pages/admin/Dashboard";
import Customers from "../pages/admin/Customers";

function AdminLayout() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <div className="admin-layout">
      <Sidebar isOpen={isOpen} onClose={closeSidebar} />

      <div className="admin-main">
        <Navbar onMenuClick={toggleSidebar} />

        <main className="admin-content">
          {/* <Dashboard /> */}
          <Customers/>
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
