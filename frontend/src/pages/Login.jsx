import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, LogIn, AlertCircle } from "lucide-react";
import API from "../api";

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await API.post("/auth/login", form);
      localStorage.setItem("token", data.token);
      navigate("/todos");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="container auth-container">
        <h1 className="app-title">Trello ToDo</h1>
        <h2>Login</h2>
        <p className="subtitle">Welcome back! Sign in to manage your tasks.</p>
        
        {error && (
          <p className="error">
            <AlertCircle size={18} /> {error}
          </p>
        )}
        
        <form onSubmit={handleSubmit} className="card">
          <div style={{ position: "relative" }}>
            <Mail size={18} style={{ position: "absolute", left: "14px", top: "16px", color: "var(--text-muted)" }} />
            <input 
              name="email" 
              type="email" 
              placeholder="Email Details" 
              value={form.email} 
              onChange={handleChange} 
              style={{ paddingLeft: "42px", width: "100%" }}
            />
          </div>
          
          <div style={{ position: "relative" }}>
            <Lock size={18} style={{ position: "absolute", left: "14px", top: "16px", color: "var(--text-muted)" }} />
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              style={{ paddingLeft: "42px", width: "100%" }}
            />
          </div>
          
          <button type="submit" style={{ marginTop: "8px" }}>
            <LogIn size={18} /> Login securely
          </button>
        </form>
        
        <p className="auth-link">
          New user? <Link to="/register">Register to start organizing</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
