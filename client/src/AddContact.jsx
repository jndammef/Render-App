import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddContact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
  });
  const [error, setError] = useState("");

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
      const res = await fetch("http://localhost:3000/api/contacts", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
          token: token,
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to add contact");
      }

      alert("Contact added successfully!");
      setFormData({
        firstname: "",
        lastname: "",
        email: "",
      });
      navigate("/contacts-list");
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Add Contact</h2>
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
        <button type="submit">Add Contact</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
