import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function EducationList() {
  const [qualifications, setQualifications] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");

  useEffect(() => {
    fetchQualifications();
  }, []);

  async function fetchQualifications() {
    try {
      const res = await fetch("http://localhost:3000/api/qualifications");
      if (!res.ok) throw new Error("Failed to fetch qualifications");
      const data = await res.json();
      setQualifications(data);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this qualification?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/api/qualifications/${id}`, {
        method: "DELETE",
        headers: { token: token },
      });
      if (!res.ok) throw new Error("Failed to delete qualification");
      fetchQualifications();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Education List</h2>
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
          {qualifications.map((qualification) => (
            <tr key={qualification._id}>
              <td>{qualification.title}</td>
              <td>{qualification.firstname}</td>
              <td>{qualification.lastname}</td>
              <td>{qualification.email}</td>
              <td>{qualification.completion}</td>
              <td>{qualification.description}</td>
              <td>
                {userRole === 'admin' && (
                  <>
                    <button onClick={() => navigate(`/edit-education/${qualification._id}`)}>Update</button>
                    <button onClick={() => handleDelete(qualification._id)}>Delete</button>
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
