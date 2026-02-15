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
  const handleGoogleSignUp = async () => {
    const { error } = await signUpUsingGoogle();
    if (error) {
      console.error("Google sign-up error:", error);    
    } else {
      navigate("/home");
    } 
  }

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

          <div style={{ textAlign: "center", color: "#8b98a8", fontSize: 13 }}>or</div>

          <button
            type="button"
            onClick={() => handleGoogleSignUp()}
            disabled={isPending}
            style={primaryBtn}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{marginRight: 8, verticalAlign: "middle"}}>
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
