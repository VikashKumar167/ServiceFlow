import React from 'react';
import {
  FaHome,
  FaUsers,
  FaTools,
  FaClipboardList,
  FaUserCog,
  FaFileInvoice,
  FaChartBar,
  FaCog
} from 'react-icons/fa';

function Sidebar({ isOpen, onClose }) {

  const menuItems = [
    { name: 'Dashboard', icon: <FaHome /> },
    { name: 'Customers', icon: <FaUsers /> },
    { name: 'Technicians', icon: <FaUserCog /> },
    { name: 'Services', icon: <FaTools /> },
    { name: 'Requests', icon: <FaClipboardList /> },
    { name: 'Invoices', icon: <FaFileInvoice /> },
    { name: 'Reports', icon: <FaChartBar /> },
    { name: 'Settings', icon: <FaCog /> }
  ];

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose}></div>
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>

        <div className="sidebar-brand">
            {/* <i className="fa-solid fa-screwdriver-wrench"></i> */}
          <h3>ServiceFlow</h3>
        </div>

        <div className="sidebar-menu">
          <p className="menu-heading">MAIN MENU</p>

          {menuItems.map((item, index) => (
            <button
              type="button"
              className={`sidebar-link ${index === 0 ? 'active' : ''}`}
              key={item.name}
              onClick={onClose}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </div>

      </aside>
    </>
  );
}

export default Sidebar;
