import React, { useState } from "react";

import { customers } from "../../data/customerData";
import CustomerDetails from "./CustomerDetails";

import "../../styles/customers.css";

function Customers() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  // Search and filter customers
  const filteredCustomers = customers.filter((customer) => {
    const searchMatch =
      customer.name.toLowerCase().includes(search.toLowerCase()) ||
      customer.email.toLowerCase().includes(search.toLowerCase()) ||
      customer.phone.includes(search);

    const statusMatch =
      statusFilter === "All" || customer.status === statusFilter;

    return searchMatch && statusMatch;
  });

  if (selectedCustomer) {
    return (
      <CustomerDetails
        customer={selectedCustomer}
        onBack={() => setSelectedCustomer(null)}
      />
    );
  }

  return (
    <div className="customers-page">
      {/* Page Heading */}

      <div className="customers-heading">
        <div>
          <h2>Customers</h2>
          <p>Manage and monitor your business customers.</p>
        </div>

        <button className="add-customer-btn">
          <i className="fa-solid fa-plus"></i>
          Add Customer
        </button>
      </div>

      {/* Statistics */}

      <div className="row g-3 mb-4">
        <div className="col-12 col-sm-4">
          <div className="customer-stat">
            <p>Total Customers</p>
            <h3>{customers.length}</h3>
          </div>
        </div>

        <div className="col-12 col-sm-4">
          <div className="customer-stat">
            <p>Active Customers</p>
            <h3>{customers.filter((c) => c.status === "Active").length}</h3>
          </div>
        </div>

        <div className="col-12 col-sm-4">
          <div className="customer-stat">
            <p>Inactive Customers</p>
            <h3>{customers.filter((c) => c.status === "Inactive").length}</h3>
          </div>
        </div>
      </div>

      {/* Customer Table */}

      <div className="customer-table-container">
        <div className="customer-table-heading">
          <div>
            <h4>All Customers</h4>
            <p>View and manage customer information</p>
          </div>
        </div>

        {/* Search and Filter */}

        <div className="customer-filters">
          <div className="customer-search">
            <i className="fa-solid fa-magnifying-glass"></i>

            <input
              type="text"
              placeholder="Search by name, email or phone..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Customers</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        {/* Table */}

        <div className="table-responsive">
          <table className="table align-middle customer-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Services</th>
                <th>Total Spent</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-name">
                        <div className="customer-avatar">
                          {customer.name.charAt(0)}
                        </div>

                        <div>
                          <strong>{customer.name}</strong>
                          <small>{customer.email}</small>
                        </div>
                      </div>
                    </td>

                    <td>{customer.phone}</td>

                    <td>{customer.address}</td>

                    <td>{customer.totalServices}</td>

                    <td className="spent-amount">
                      ₹{customer.totalSpent.toLocaleString("en-IN")}
                    </td>

                    <td>
                      <span
                        className={`customer-status ${customer.status.toLowerCase()}`}
                      >
                        {customer.status}
                      </span>
                    </td>

                    <td>
                      <button
                      type="button"
                        className="btn-view"
                        onClick={() => setSelectedCustomer(customer)}
                      >
                        <i className="fa-regular fa-eye"></i> View
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center py-4">
                    No customers found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="customer-results">
          Showing {filteredCustomers.length} of {customers.length} customers
        </div>
      </div>
    </div>
  );
}

export default Customers;
