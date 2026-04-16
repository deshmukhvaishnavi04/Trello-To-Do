import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, UserPlus, AlertCircle } from "lucide-react";
import API from "../api";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const { data } = await API.post("/auth/register", form);
      localStorage.setItem("token", data.token);
      navigate("/todos");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="container auth-container">
        <h1 className="app-title">Trello ToDo</h1>
        <h2>Register</h2>
        <p className="subtitle">Create your account and start tracking your tasks beautifully.</p>
        
        {error && (
          <p className="error">
            <AlertCircle size={18} /> {error}
          </p>
        )}
        
        <form onSubmit={handleSubmit} className="card">
          <div style={{ position: "relative" }}>
            <User size={18} style={{ position: "absolute", left: "14px", top: "16px", color: "var(--text-muted)" }} />
            <input 
              name="name" 
              placeholder="Full Name" 
              value={form.name} 
              onChange={handleChange} 
              style={{ paddingLeft: "42px", width: "100%" }}
            />
          </div>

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
              placeholder="Create a Password"
              value={form.password}
              onChange={handleChange}
              style={{ paddingLeft: "42px", width: "100%" }}
            />
          </div>
          
          <button type="submit" style={{ marginTop: "8px" }}>
            <UserPlus size={18} /> Create Account
          </button>
        </form>
        
        <p className="auth-link">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
