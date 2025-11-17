import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ContactsList() {
  const [contacts, setContacts] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userRole = localStorage.getItem("userRole");

  useEffect(() => {
    fetchContacts();
  }, []);

  async function fetchContacts() {
    try {
      const res = await fetch("http://localhost:3000/api/contacts");
      if (!res.ok) throw new Error("Failed to fetch contacts");
      const data = await res.json();
      setContacts(data);
    } catch (error) {
      setError(error.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this contact?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://localhost:3000/api/contacts/${id}`, {
        method: "DELETE",
        headers: { token: token },
      });
      if (!res.ok) throw new Error("Failed to delete contact");
      fetchContacts();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <div>
      <h2>Contacts List</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <table border="1">
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact._id}>
              <td>{contact.firstname}</td>
              <td>{contact.lastname}</td>
              <td>{contact.email}</td>
              <td>
                {userRole === 'admin' && (
                  <>
                    <button onClick={() => navigate(`/edit-contact/${contact._id}`)}>Update</button>
                    <button onClick={() => handleDelete(contact._id)}>Delete</button>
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
