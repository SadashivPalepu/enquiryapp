import React, { useState, useEffect } from "react";
import EnquiryForm from "./EnquiryForm";
import EnquiryList from "./EnquiryList";
import SearchBar from "./SearchBar";
import "./styles.css";

const API_BASE = "https://enquiryapirepo.onrender.com/api/enquiries";
//const API_BASE = "http://localhost:8000/students";
export default function App() {
  const [enquiries, setEnquiries] = useState([]);
  const [editingEnquiry, setEditingEnquiry] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = () => {
    fetch(API_BASE)
      .then(res => res.json())
      .then(data => setEnquiries(data))
      .catch(err => setError("Failed to fetch enquiries."));
  };

  const addEnquiry = (enquiry) => {
    fetch(API_BASE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    })
      .then(res => {
        if (!res.ok) throw new Error("Error creating enquiry");
        return res.json();
      })
      .then(() => {
        fetchEnquiries();
        setError(null);
      })
      .catch(() => setError("Failed to add enquiry."));
  };

  const updateEnquiry = (id, enquiry) => {
    fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(enquiry),
    })
      .then(res => {
        if (!res.ok) throw new Error("Error updating enquiry");
        return res.json();
      })
      .then(() => {
        fetchEnquiries();
        setEditingEnquiry(null);
        setError(null);
      })
      .catch(() => setError("Failed to update enquiry."));
  };

  const deleteEnquiry = (id) => {
    if (!window.confirm("Are you sure you want to delete this enquiry?")) return;
    fetch(`${API_BASE}/${id}`, { method: "DELETE" })
      .then(res => {
        if (res.status === 204) {
          fetchEnquiries();
          setError(null);
        } else {
          throw new Error("Error deleting enquiry");
        }
      })
      .catch(() => setError("Failed to delete enquiry."));
  };

  const searchEnquiries = (type, value) => {
    if (!value.trim()) {
      fetchEnquiries();
      return;
    }
    fetch(`${API_BASE}/${type}/${encodeURIComponent(value)}`)
      .then(res => {
        if (!res.ok) throw new Error("Error searching enquiries");
        return res.json();
      })
      .then(data => setEnquiries(data))
      .catch(() => setError("Search failed."));
  };

  return (
    <div className="container">
      <h1>Enquiry Management</h1>
      {error && <div className="error-message">{error}</div>}
      <EnquiryForm
        initialData={editingEnquiry}
        onSubmit={(data) => editingEnquiry ? updateEnquiry(editingEnquiry.id, data) : addEnquiry(data)}
        onCancel={() => setEditingEnquiry(null)}
      />
      <SearchBar onSearch={searchEnquiries} />
      <EnquiryList
        enquiries={enquiries}
        onEdit={setEditingEnquiry}
        onDelete={deleteEnquiry}
      />
    </div>
  );
}
