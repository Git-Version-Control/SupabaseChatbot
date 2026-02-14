import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/Auth";
import HelloUser from "./HelloUser";

const Header = () => {
  const auth = useAuth();
  const navigate = useNavigate();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (!auth) return null;

  const { signOut } = auth;

  const handleLogout = async () => {
    setIsSigningOut(true);
    try {
      await signOut();
      navigate("/");
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <header style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, width: "100%", background: "white", boxShadow: "0 1px 0 rgba(15,23,42,0.06)", boxSizing: "border-box" }}>
      <div className="header-container" style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: "1 1 auto", minWidth: 0 }}>
          <div className="header-logo" style={{ width: 36, height: 36, borderRadius: 8, background: "linear-gradient(135deg,#2a9df4,#6c5ce7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, flexShrink: 0 }}>CB</div>
          <div style={{ minWidth: 0 }}>
            <div className="header-title" style={{ fontSize: 18, fontWeight: 700, whiteSpace: "nowrap", margin: 0 }}>Chatbot</div>
            <div className="header-subtitle" style={{ fontSize: 12, color: "#6b7280", margin: 0 }}>Your AI assistant</div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
          <div className="header-greeting" style={{ color: "#374151", fontWeight: 600, whiteSpace: "normal", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis" }}><HelloUser /></div>
          <button
            onClick={handleLogout}
            disabled={isSigningOut}
            aria-label="Logout"
            className="header-button"
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              background: isSigningOut ? "#d1e7ff" : "linear-gradient(90deg,#0066cc,#2a9df4)",
              color: "white",
              border: "none",
              cursor: isSigningOut ? "not-allowed" : "pointer",
              fontWeight: 600,
              minWidth: 96,
              transition: "all 0.2s",
            }}
          >
            {isSigningOut ? "Signing out..." : "Logout"}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;