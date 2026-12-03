import React from "react";
import { customerServices } from "../../data/customerServiceData";
import "../../styles/customer-details.css";

const CustomerDetails = ({ customer, onBack }) => {
  const services = customerServices.filter(
    (service) => service.customerId === customer.id
  );

  return (
    <div className="customer-details-page">

      {/* Page Heading */}
      <div className="details-heading">
        <div>
          <button className="back-btn" onClick={onBack}>
            <i className="fa-solid fa-arrow-left"></i> Back to Customers
          </button>
          <h2>Customer Profile</h2>
          <p>View customer information and service history.</p>
        </div>

        <button className="edit-customer-btn">
          <i className="fa-solid fa-pen"></i> Edit Customer
        </button>
      </div>

      {/* Profile Header */}
      <div className="customer-profile-card">
        <div className="profile-avatar">
          {customer.name.charAt(0).toUpperCase()}
        </div>

        <div className="profile-main-info">
          <h3>{customer.name}</h3>
          <p>{customer.id}</p>
          <span className={`customer-status ${customer.status.toLowerCase()}`}>
            {customer.status}
          </span>
        </div>

        <div className="profile-joined">
          <span>Customer Since</span>
          <strong>{customer.joinedDate}</strong>
        </div>
      </div>

      {/* Customer Statistics */}
      <div className="details-stats">
        <div className="details-stat-card">
          <div className="details-stat-icon blue">
            <i className="fa-solid fa-screwdriver-wrench"></i>
          </div>
          <div>
            <p>Total Services</p>
            <h3>{customer.totalServices}</h3>
          </div>
        </div>

        <div className="details-stat-card">
          <div className="details-stat-icon green">
            <i className="fa-solid fa-indian-rupee-sign"></i>
          </div>
          <div>
            <p>Total Spent</p>
            <h3>₹{customer.totalSpent.toLocaleString("en-IN")}</h3>
          </div>
        </div>

        <div className="details-stat-card">
          <div className="details-stat-icon orange">
            <i className="fa-solid fa-calendar-check"></i>
          </div>
          <div>
            <p>Account Status</p>
            <h3>{customer.status}</h3>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="details-section-card">
        <h3>Contact Information</h3>

        <div className="contact-grid">
          <div className="contact-item">
            <i className="fa-regular fa-envelope"></i>
            <div>
              <span>Email Address</span>
              <strong>{customer.email}</strong>
            </div>
          </div>

          <div className="contact-item">
            <i className="fa-solid fa-phone"></i>
            <div>
              <span>Phone Number</span>
              <strong>{customer.phone}</strong>
            </div>
          </div>

          <div className="contact-item">
            <i className="fa-solid fa-location-dot"></i>
            <div>
              <span>Address</span>
              <strong>{customer.address}</strong>
            </div>
          </div>

          <div className="contact-item">
            <i className="fa-regular fa-calendar"></i>
            <div>
              <span>Registration Date</span>
              <strong>{customer.joinedDate}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Service History */}
      <div className="details-section-card">
        <div className="history-heading">
          <div>
            <h3>Service History</h3>
            <p>Previous service requests from this customer.</p>
          </div>
          <span>{services.length} Records</span>
        </div>

        <div className="table-responsive">
          <table className="customer-history-table">
            <thead>
              <tr>
                <th>Service ID</th>
                <th>Service</th>
                <th>Date</th>
                <th>Technician</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {services.length > 0 ? (
                services.map((service) => (
                  <tr key={service.id}>
                    <td>{service.id}</td>
                    <td>{service.service}</td>
                    <td>{service.date}</td>
                    <td>{service.technician}</td>
                    <td>₹{service.amount.toLocaleString("en-IN")}</td>
                    <td>
                      <span
                        className={`history-status ${service.status
                          .toLowerCase()
                          .replace(" ", "-")}`}
                      >
                        {service.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="empty-history">
                    No service history found for this customer.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

export default CustomerDetails;