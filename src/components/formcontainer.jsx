// src/components/FormContainer.jsx
import React, { useState } from "react";

export default function FormContainer() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const toggle = () => {
    setIsLogin(!isLogin);
    setForm({ email: "", password: "", name: "" });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      // placeholder - in real app you'd authenticate
      alert(`Login attempt\nEmail: ${form.email}\nPassword: ${form.password}`);
    } else {
      alert(`Signup attempt\nName: ${form.name}\nEmail: ${form.email}\nPassword: ${form.password}`);
    }
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: 16,
      borderRadius: 8,
      maxWidth: 360
    }}>
      <h3>{isLogin ? "Login" : "Sign Up"}</h3>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <div style={{ marginBottom: 8 }}>
            <label>
              Name
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required={!isLogin}
                style={{ display: "block", width: "100%", padding: 6, marginTop: 4 }}
              />
            </label>
          </div>
        )}

        <div style={{ marginBottom: 8 }}>
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ display: "block", width: "100%", padding: 6, marginTop: 4 }}
            />
          </label>
        </div>

        <div style={{ marginBottom: 8 }}>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={6}
              style={{ display: "block", width: "100%", padding: 6, marginTop: 4 }}
            />
          </label>
        </div>

        <button type="submit" style={{ padding: "8px 12px" }}>
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </form>

      <p style={{ marginTop: 10 }}>
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <button onClick={toggle} style={{ marginLeft: 8 }}>
          {isLogin ? "Create account" : "Login"}
        </button>
      </p>
    </div>
  );
}
