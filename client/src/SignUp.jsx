import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSignUpFormSubmission(e) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) { // added this to check password match
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/auth/register", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ email, name, password }),
      });

      if (!res.ok) {
        throw new Error(await res.json() || "Registration failed");
      }
      const data = await res.json();
      if (data.isReg) {
        alert("Registration successful! Please sign in.");
        navigate("/signin");
      }
    } catch (error) {
      setError(error.message || "Registration Failed");
    }
  }

  return (
    <div>
      <h2>JNTECH Sign Up form</h2>
      <form onSubmit={handleSignUpFormSubmission}>
        <label>
          Name <br />
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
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
          Password <br />
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <br />

        <label>
          Confirm Password <br />
          <input
            required
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </label>
        <br />
        <button type="submit">Sign Up</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
