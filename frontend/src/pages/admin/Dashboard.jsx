import React from "react";

import StatCard from "../../components/cards/StatCard";

import { dashboardStats, dashboardOverview } from "../../data/dashboardData";

import "../../styles/dashboard.css";
import RevenueChart from "../../components/cards/RevenueChart";
import RecentRequests from "../../components/tables/RecentRequests";

function Dashboard() {
  return (
    <div className="dashboard-page">
      {/* Page heading */}
      <div className="dashboard-heading">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening with your business.</p>
        </div>

        <button className="dashboard-date">
          <i className="fa-regular fa-calendar"></i>
          This Month
        </button>
      </div>

      {/* KPI Cards */}
      <div className="row g-4 mb-4">
        {dashboardStats.map((item) => (
          <div className="col-12 col-sm-6 col-xl-3" key={item.id}>
            <StatCard
              title={item.title}
              value={item.value}
              change={item.change}
              description={item.description}
              icon={item.icon}
              color={item.color}
            />
          </div>
        ))}
      </div>

      {/* Service Overview */}
      <div className="section-heading">
        <h4>Service Overview</h4>
        <p>Current status of your service requests</p>
      </div>

      <div className="row g-4">
        {dashboardOverview.map((item) => (
          <div className="col-12 col-sm-6 col-xl-3" key={item.id}>
            <div className="overview-card">
              <div className={`overview-icon ${item.color}`}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>

              <div>
                <h3>{item.value}</h3>
                <p>{item.title}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Revenue Analytics */}
      <div className="row g-4 mt-2">
        <div className="col-12">
          <RevenueChart />
        </div>
      </div>

      {/* Recent Requests */}
      <div className="row g-4 mt-2">
        <div className="col-12">
          <RecentRequests />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
