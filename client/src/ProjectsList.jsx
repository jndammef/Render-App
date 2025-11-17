import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ProjectsList() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");

  useEffect(() => {
    fetchProjects();
  }, []);

  async function fetchProjects() {
    try {
      const res = await fetch("http://localhost:3000/api/projects");
      if (!res.ok) throw new Error("Failed to fetch projects");
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/api/projects/${id}`, {
        method: "DELETE",
        headers: { token: token },
      });
      if (!res.ok) throw new Error("Failed to delete project");
      fetchProjects();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Projects List</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>Title</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Completion</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map((project) => (
            <tr key={project._id}>
              <td>{project.title}</td>
              <td>{project.firstname}</td>
              <td>{project.lastname}</td>
              <td>{project.email}</td>
              <td>{project.completion}</td>
              <td>{project.description}</td>
              <td>
                {userRole === 'admin' && (
                  <>
                    <button onClick={() => navigate(`/edit-project/${project._id}`)}>Update</button>
                    <button onClick={() => handleDelete(project._id)}>Delete</button>
                  </>
                )}
                {userRole !== 'admin' && <span>View Only</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
