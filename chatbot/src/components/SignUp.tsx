import React, {  useActionState } from "react";
import { useAuth } from "../context/Auth";
import { Link, useNavigate } from "react-router-dom";


const SignUp = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  if (!auth) return <div>Loading...</div>;

  const { signUpUsingGoogle, signUpUsingEmailPassword } = auth;

  const [error, submitAction, isPending] = useActionState(
    async (_: any, formData: any) => {
      const email = formData.get("email");
      const password = formData.get("password");
      if (!email || !password) {
        return { error: new Error("Email and password are required") };
      }
      const { success, data, error } = await signUpUsingEmailPassword(email, password);
      if (error) {
        return { error: error };
      }
      if (success && data?.session) {
        navigate("/home");
        return null;
      }
      return null;
    },
    null,
  );

  const cardStyle: React.CSSProperties = {
    maxWidth: 420,
    margin: "48px auto",
    padding: 24,
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(16,24,40,0.08)",
    background: "linear-gradient(180deg,#ffffff,#fbfdff)",
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto",
  };

  const inputStyle: React.CSSProperties = {
    padding: "12px 14px",
    border: "1px solid #e6eef8",
    borderRadius: 8,
    fontSize: 14,
    outline: "none",
    transition: "box-shadow 0.15s, border-color 0.15s",
  };

  const labelStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 6 };

  const primaryBtn: React.CSSProperties = {
    width: "100%",
    padding: "12px 16px",
    marginTop: 8,
    background: "linear-gradient(90deg,#0066cc,#2a9df4)",
    color: "white",
    border: "none",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    cursor: isPending ? "not-allowed" : "pointer",
  };

  const subtleText: React.CSSProperties = { color: "#616e7c", fontSize: 14 };

  return (
    <div style={cardStyle}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ width: 48, height: 48, borderRadius: 10, background: "linear-gradient(135deg,#2a9df4,#6c5ce7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700 }}>CB</div>
        <div>
          <h2 style={{ margin: 0, fontSize: 20 }}>Create Account</h2>
          <div style={subtleText}>Join and start building with the chatbot</div>
        </div>
      </div>

      <p style={{ marginTop: 12 }}>
        <span style={subtleText}>Already have an account? </span>
        <Link to="/" style={{ color: "#0066cc", textDecoration: "none", fontWeight: 600 }}>
          Sign In
        </Link>
      </p>

      {error && <p style={{ color: "#c92a2a" }}>{error.error.message}</p>}

      <form action={submitAction}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 8 }}>
          <label style={labelStyle}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Email</span>
            <input type="email" name="email" disabled={isPending} required style={inputStyle} />
          </label>

          <label style={labelStyle}>
            <span style={{ fontWeight: 600, fontSize: 13 }}>Password</span>
            <input type="password" name="password" disabled={isPending} required minLength={6} style={inputStyle} />
          </label>

          <button type="submit" disabled={isPending} style={primaryBtn}>
            {isPending ? "Signing up..." : "Create account"}
          </button>

          {/* <div style={{ textAlign: "center", color: "#8b98a8", fontSize: 13 }}>or</div> */}
{/* 
          <button
            type="button"
            onClick={() => signUpUsingGoogle()}
            disabled={isPending}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid #e6eef8",
              background: "white",
              cursor: "pointer",
              fontWeight: 600,
            }}
          >
            <img src="/google-icon.svg" alt="google" style={{ width: 18, height: 18 }} />
            Continue with Google
          </button> */}
        </div>
      </form>
    </div>
  );
};

export default SignUp;
