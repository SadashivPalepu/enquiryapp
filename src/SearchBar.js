import React, { useState } from "react";

export default function SearchBar({ onSearch }) {
  const [searchType, setSearchType] = useState("phoneNo");
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = e => {
    e.preventDefault();
    onSearch(searchType, searchTerm);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "25px" }}>
      <label htmlFor="searchType">Search By: </label>
      <select id="searchType" value={searchType} onChange={e => setSearchType(e.target.value)}>
        <option value="phoneNo">Phone Number</option>
        <option value="courseId">Course ID</option>
        <option value="courseName">Course Name</option>
      </select>

      <input
        type="text"
        placeholder="Enter search term"
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        required
        style={{ marginLeft: "10px", padding: "5px 10px", width: "250px" }}
      />

      <button type="submit" style={{ marginLeft: "10px" }}>Search</button>
    </form>
  );
}
