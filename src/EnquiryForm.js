import React, { useState, useEffect } from "react";

const emptyCourse = { courseId: "", courseName: "" };

export default function EnquiryForm({ initialData, onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [courses, setCourses] = useState([{ ...emptyCourse }]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setPhoneNo(initialData.phoneNo || "");
      setCourses(initialData.courses.length ? initialData.courses : [{ ...emptyCourse }]);
      setErrors({});
    } else {
      clearForm();
    }
  }, [initialData]);

  const clearForm = () => {
    setName("");
    setPhoneNo("");
    setCourses([{ ...emptyCourse }]);
    setErrors({});
  };

  const handleCourseChange = (index, field, value) => {
    const newCourses = courses.map((c, i) =>
      i === index ? { ...c, [field]: value } : c
    );
    setCourses(newCourses);
  };

  const addCourse = () => setCourses([...courses, { ...emptyCourse }]);

  const removeCourse = (index) => {
    if (courses.length === 1) return;
    setCourses(courses.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required.";
    if (!phoneNo.trim()) newErrors.phoneNo = "Phone number is required.";
    courses.forEach((c, i) => {
      if (!c.courseId.trim() || !c.courseName.trim()) {
        newErrors[`course${i}`] = "Both Course ID and Course Name are required.";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ name, phoneNo, courses });
    clearForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name"
      />
      {errors.name && <small className="error-message">{errors.name}</small>}

      <label htmlFor="phoneNo">Phone Number</label>
      <input
        id="phoneNo"
        value={phoneNo}
        onChange={e => setPhoneNo(e.target.value)}
        placeholder="Enter phone number"
      />
      {errors.phoneNo && <small className="error-message">{errors.phoneNo}</small>}

      <label>Courses</label>
      {courses.map((course, idx) => (
        <div key={idx} style={{ display: "flex", gap: "10px", marginBottom: "8px" }}>
          <input
            type="text"
            placeholder="Course ID"
            value={course.courseId}
            onChange={e => handleCourseChange(idx, "courseId", e.target.value)}
          />
          <input
            type="text"
            placeholder="Course Name"
            value={course.courseName}
            onChange={e => handleCourseChange(idx, "courseName", e.target.value)}
          />
          <button type="button" onClick={() => removeCourse(idx)} style={{ backgroundColor: "#dc3545", color: "#fff" }}>
            &times;
          </button>
        </div>
      ))}
      {Object.keys(errors).filter(k => k.startsWith("course")).map(k => (
        <small key={k} className="error-message">{errors[k]}</small>
      ))}

      <button type="button" onClick={addCourse} style={{ marginBottom: "15px" }}>
        + Add Course
      </button>

      <div>
        <button type="submit" style={{ marginRight: "12px" }}>
          {initialData ? "Update Enquiry" : "Add Enquiry"}
        </button>
        {initialData && (
          <button type="button" onClick={onCancel} style={{ backgroundColor: "#6c757d", color: "#fff" }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
