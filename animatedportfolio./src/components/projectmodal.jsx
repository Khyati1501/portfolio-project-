import { useEffect, useState } from "react";

export default function ProjectModal({ open, onClose, onSubmit, editingProject }) {
  const [form, setForm] = useState({
    id: null,
    title: "",
    description: "",
    image: null,        
    tech: "",
  });

  const [preview, setPreview] = useState(null);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  
  useEffect(() => {
    if (editingProject) {
      setForm({
        id: editingProject.id,
        title: editingProject.title,
        description: editingProject.description,
        image: editingProject.image,  
        tech: editingProject.tech,
      });

      setPreview(editingProject.image);
    } else {
      setForm({ id: null, title: "", description: "", image: null, tech: "" });
      setPreview(null);
    }
  }, [editingProject]);

  if (!open) return null;


  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setForm({ ...form, image: file });

   
    setPreview(URL.createObjectURL(file));
  };

  
  const handleSave = async () => {
    if (!form.title || !form.description || !form.tech) {
      return showToast("Please fill all fields.");
    }

    if (!form.id && !form.image) {
      return showToast("Please upload an image.");
    }

    try {
      await onSubmit(form);
      showToast("Saved!");

      setTimeout(() => {
        onClose();
        setForm({ id: null, title: "", description: "", image: null, tech: "" });
        setPreview(null);
      }, 600);

    } catch {
      showToast("Error saving project.");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal">

        {toast && <div className="toast">{toast}</div>}

        <h2>{form.id ? "Edit Project" : "Add Project"}</h2>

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

        {/* Choose Image File */}
        <input type="file" accept="image/*" onChange={handleFileChange} />

        {/* Preview Image */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{ width: "100%", borderRadius: "6px", marginTop: "10px" }}
          />
        )}

        <input
          placeholder="Tech (comma separated)"
          value={form.tech}
          onChange={(e) => setForm({ ...form, tech: e.target.value })}
        />

        <div className="modal-actions">
          <button className="save-btn" onClick={handleSave}>
            {form.id ? "Save Changes" : "Add Project"}
          </button>

          <button
            className="cancel-btn"
            onClick={() => {
              onClose();
              setForm({ id: null, title: "", description: "", image: null, tech: "" });
              setPreview(null);
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

