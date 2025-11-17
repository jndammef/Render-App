import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditEducation() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [completion, setCompletion] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchQualification();
  }, []);

  async function fetchQualification() {
    try {
      const res = await fetch(`http://localhost:3000/api/qualifications/${id}`);
      if (!res.ok) throw new Error("Failed to fetch qualification");
      const data = await res.json();
      setTitle(data.title);
      setFirstname(data.firstname);
      setLastname(data.lastname);
      setEmail(data.email);
      setCompletion(data.completion);
      setDescription(data.description);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/api/qualifications/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
          token: token,
        },
        body: JSON.stringify({
          title,
          firstname,
          lastname,
          email,
          completion,
          description,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update qualification");
      }

      alert("Education updated successfully!");
      navigate("/education-list");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Edit Education</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Title <br />
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <br />

        <label>
          First Name <br />
          <input
            required
            value={firstname}
            onChange={(e) => setFirstname(e.target.value)}
          />
        </label>
        <br />

        <label>
          Last Name <br />
          <input
            required
            value={lastname}
            onChange={(e) => setLastname(e.target.value)}
          />
        </label>
        <br />

        <label>
          Email <br />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <br />

        <label>
          Completion Date <br />
          <input
            required
            type="date"
            value={completion}
            onChange={(e) => setCompletion(e.target.value)}
          />
        </label>
        <br />

        <label>
          Description <br />
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>
        <br />
        <button type="submit">Update Education</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
