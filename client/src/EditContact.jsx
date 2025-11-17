import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchContact();
  }, []);

  async function fetchContact() {
    try {
      const res = await fetch(`http://localhost:3000/api/contacts/${id}`);
      if (!res.ok) throw new Error("Failed to fetch contact");
      const data = await res.json();
      setFormData(data);
    } catch (error) {
      setError(error.message);
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/api/contacts/${id}`, {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
          token: token,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to update contact");
      }

      alert("Contact updated successfully!");
      navigate("/contacts-list");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Edit Contact</h2>
      <form onSubmit={handleSubmit}>
        <label>
          First Name <br />
          <input
            required
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
          />
        </label>
        <br />

        <label>
          Last Name <br />
          <input
            required
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
          />
        </label>
        <br />

        <label>
          Email <br />
          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        <br />
        <button type="submit">Update Contact</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
