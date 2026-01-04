import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const expected = import.meta.env.VITE_ADMIN_PASS || "admin123";
    if (password === expected) {
      localStorage.setItem("adminAuthed", "true");
      navigate("/admin", { replace: true });
    } else {
      setError("Invalid password");
    }
  };

  return (
    <div className="min-h-screen pt-16 flex items-center justify-center bg-background">
      <form onSubmit={handleLogin} className="spiritual-card w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-4">Admin Login</h1>
        <p className="text-sm text-muted-foreground mb-4">Enter the admin password to continue.</p>
        <input
          type="password"
          className="w-full border border-border rounded-lg px-3 py-3 mb-3"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <div className="text-destructive text-sm mb-3">{error}</div>}
        <button type="submit" className="btn-spiritual w-full">Sign in</button>
      </form>
    </div>
  );
};

export default AdminLogin;





