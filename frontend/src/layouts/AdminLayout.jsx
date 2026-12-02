
import React, { useState } from 'react';

import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

import '../styles/admin-layout.css';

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

      <Sidebar
        isOpen={isOpen}
        onClose={closeSidebar}
      />

      <div className="admin-main">

        <Navbar onMenuClick={toggleSidebar} />

        <main className="admin-content">

          <h2>Welcome to ServiceFlow</h2>

          <p>
            Manage your customers, technicians and service requests
            from one place.
          </p>

          <div className="content-placeholder">
            Your dashboard content will appear here.
          </div>

        </main>

      </div>

    </div>
  );
}

export default AdminLayout;
