import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSignInFormSubmission(e) {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch("http://localhost:3000/api/auth/signin", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Login failed");
      }
      const data = await res.json();
      const token = data.token;
      const userName = data.user?.name || "User";
      const userRole = data.user?.role || "user";
      localStorage.setItem("token", token);
      localStorage.setItem("userName", userName);
      localStorage.setItem("userRole", userRole);
      alert(`Welcome ${userName}!`);
      navigate("/");
    } catch (error) {
      setError(error.message || "Login Failed");
    }
  }

  return (
    <div>
      <h2>Sign In into your JNTECH account</h2>
      <form onSubmit={handleSignInFormSubmission}>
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
        <button type="submit">Sign In</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
