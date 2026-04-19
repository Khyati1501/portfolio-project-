import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import ProjectModal from "./projectmodal.jsx";

export const Projects = () => {
  const [dynamicProjects, setDynamicProjects] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  
  const staticProjects = [
    {
      id: "static1",
      title: "Banking SaaS App",
      description: "A modern SaaS platform with Flutter + OpenAI.",
      image: "/projects/stashfinn.jpeg",
      tech: "Flutter, OpenAI, Node.js",
    },
    {
      id: "static2",
      title: "HR Management App",
      description: "Analytics, scheduling, employee management.",
      image: "/projects/ozhrms.jpeg",
      tech: "Flutter, Node.js, MongoDB",
    },
    {
      id: "static3",
      title: "AI Chatbot App",
      description: "AI-powered chatbot for dynamic conversations.",
      image: "/projects/chatbotapp.jpeg",
      tech: "Flutter, Node.js, MongoDB",
    },
  ];

  
  const loadProjects = () => {
    fetch("http://127.0.0.1:5000/projects")
      .then((res) => res.json())
      .then((data) => setDynamicProjects(data));
  };

  useEffect(loadProjects, []);

  const allProjects = [...staticProjects, ...dynamicProjects];


  const handleSubmit = async (form) => {
    const formData = new FormData();
    formData.append("title", form.title);
    formData.append("description", form.description);
    formData.append("tech", form.tech);

    
    if (form.image instanceof File) {
      formData.append("image", form.image);
    }

    const url = form.id
      ? `http://127.0.0.1:5000/projects/${form.id}`
      : "http://127.0.0.1:5000/projects";

    const method = form.id ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      body: formData,
    });

    const data = await res.json();
    console.log("Add/Edit response:", data);

    loadProjects();
    setModalOpen(false);
    setEditing(null);
  };

 
  const deleteProject = async (id) => {
    await fetch(`http://127.0.0.1:5000/projects/${id}`, {
      method: "DELETE",
    });

    loadProjects();
  };

  return (
    <motion.section id="projects" className="projects">
      <button
        className="add-project-btn"
        onClick={() => {
          setEditing(null);
          setModalOpen(true);
        }}
      >
        + Add Project
      </button>

      <div className="project-grid">
        {allProjects.map((p) => (
          <div className="project-card" key={p.id}>
            <div
              className="project-image"
              style={{ backgroundImage: `url('${p.image}')` }}
            />

            <h3>{p.title}</h3>
            <p>{p.description}</p>

            <div className="project-tech">
              {p.tech.split(",").map((t, i) => (
                <span key={i}>{t.trim()}</span>
              ))}
            </div>

            {/* CRUD buttons only for backend projects */}
            {!p.id.toString().includes("static") && (
              <div className="crud-buttons">
                <button
                  onClick={() => {
                    setEditing(p);
                    setModalOpen(true);
                  }}
                >
                  ✏️ Edit
                </button>

                <button onClick={() => deleteProject(p.id)}>🗑 Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>

      <ProjectModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSubmit}
        editingProject={editing}
      />
    </motion.section>
  );
};
