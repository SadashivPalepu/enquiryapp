import React from "react";

export default function EnquiryList({ enquiries, onEdit, onDelete }) {
  if (!enquiries.length) return <p>No enquiries found.</p>;

  return (
    <div className="enquiry-list">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone Number</th>
            <th>Courses</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map(({ id, name, phoneNo, courses }) => (
            <tr key={id}>
              <td>{name}</td>
              <td>{phoneNo}</td>
              <td>
                {courses.map(c => `${c.courseId} - ${c.courseName}`).join(", ")}
              </td>
              <td className="action-buttons">
                <button className="edit" onClick={() => onEdit({ id, name, phoneNo, courses })}>
                  Edit
                </button>
                <button className="delete" onClick={() => onDelete(id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
