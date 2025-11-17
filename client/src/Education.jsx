import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Education() {
  const navigate = useNavigate();
  
  const [title, setTitle] = useState("");
  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [completion, setCompletion] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:3000/api/qualifications", {
        method: "POST",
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
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to add education");
      }
      alert("Education added successfully!");
      navigate("/");
    } catch (error) {
      setError(error.message || "Failed to add education");
    }
  }

  return (
    <div>
      <h2>Add Education</h2>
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
        <button type="submit">Add Education</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
