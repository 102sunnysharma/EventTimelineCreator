import { useState } from "react";

const AddMilestone = ({ addMilestone }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    status: "Planned",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title || !formData.date) return;

    addMilestone(formData);

    setFormData({
      title: "",
      description: "",
      date: "",
      status: "Planned",
    });
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2>Add Milestone</h2>

      <input
        type="text"
        name="title"
        placeholder="Milestone Title"
        value={formData.title}
        onChange={handleChange}
      />

      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
      />

      <input
        type="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
      />

      <select
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option>Planned</option>
        <option>In Progress</option>
        <option>Completed</option>
        <option>Delayed</option>
      </select>

      <button type="submit">Add Milestone</button>
    </form>
  );
};

export default AddMilestone;

