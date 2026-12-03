import React from "react";

function StatCard({ title, value, change, description, icon, color }) {
  return (
    <div className="stat-card">

      <div className="stat-card-top">

        <div>
          <p className="stat-title">{title}</p>
          <h3 className="stat-value">{value}</h3>
        </div>

        <div className={`stat-icon ${color}`}>
          <i className={`fa-solid ${icon}`}></i>
        </div>

      </div>

      <div className="stat-footer">
        <span className="stat-change">
          <i className="fa-solid fa-arrow-trend-up"></i>
          {change}
        </span>

        <span className="stat-description">{description}</span>
      </div>

    </div>
  );
}

export default StatCard;
