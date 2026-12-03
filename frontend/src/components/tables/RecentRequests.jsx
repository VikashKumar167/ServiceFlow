import React from "react";

import { recentRequests } from "../../data/dashboardData";

function RecentRequests() {

  const getStatusClass = (status) => {
    switch (status) {
      case "Completed":
        return "status-completed";

      case "Pending":
        return "status-pending";

      case "Ongoing":
        return "status-ongoing";

      case "Cancelled":
        return "status-cancelled";

      default:
        return "";
    }
  };

  return (
    <div className="dashboard-panel requests-panel">

      <div className="panel-heading">
        <div>
          <h4>Recent Service Requests</h4>
          <p>Latest customer service bookings</p>
        </div>

        <button className="view-all-btn" type="button">
          View All
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      <div className="table-responsive">

        <table className="table align-middle requests-table">

          <thead>
            <tr>
              <th>Request ID</th>
              <th>Customer</th>
              <th>Service</th>
              <th>Technician</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {recentRequests.map((request) => (

              <tr key={request.id}>

                <td className="request-id">
                  {request.id}
                </td>

                <td>{request.customer}</td>

                <td>{request.service}</td>

                <td>{request.technician}</td>

                <td>{request.date}</td>

                <td className="request-amount">
                  {request.amount}
                </td>

                <td>
                  <span className={`status-badge ${getStatusClass(request.status)}`}>
                    {request.status}
                  </span>
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default RecentRequests;
