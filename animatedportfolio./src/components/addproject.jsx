import { useState } from "react";

export default function AddProject() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    tech: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:5000/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
      .then(() => {
        alert("Project added!");
        setForm({ title: "", description: "", image: "", tech: "" });
      });
  };

  return (
    <div className="page-container">
      <h2>Add New Project</h2>

      <form className="project-form" onSubmit={handleSubmit}>
        <input
          placeholder="Project Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Project Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          placeholder="Image URL"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
        />

        <input
          placeholder="Tech (comma separated)"
          value={form.tech}
          onChange={(e) => setForm({ ...form, tech: e.target.value })}
        />

        <button className="add-btn">Add Project</button>
      </form>
    </div>
  );
}
