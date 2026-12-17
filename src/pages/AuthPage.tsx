import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  loginStudentAccount,
  registerStudentAccount,
  requestPasswordReset,
} from "../lib/firebase/auth";
import { useAuth } from "../hooks/useAuth";
import { Lock, Mail, User as UserIcon, CheckCircle2, AlertCircle } from "lucide-react";

type AuthMode = "login" | "register" | "reset";

export function AuthPage() {
  const { user, isFirebaseReady } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  if (user) {
    return (
      <div className="wc-container" style={{ maxWidth: "460px", paddingBlock: "2.5rem" }}>
        <div className="wc-card" style={{ display: "grid", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--status-success)" }}>
            <CheckCircle2 size={20} />
            <strong>Signed in as {user.email}</strong>
          </div>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
            Email verification status: {user.emailVerified ? "Verified" : "Pending verification (optional during study)"}.
          </p>
          <button type="button" className="wc-btn wc-btn--primary" onClick={() => navigate("/dashboard")}>
            Continue to Student Dashboard
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setInfoMsg(null);
    setBusy(true);

    try {
      if (mode === "login") {
        await loginStudentAccount(email, password);
        navigate("/dashboard");
      } else if (mode === "register") {
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters.");
        }
        await registerStudentAccount(email, password, displayName || email.split("@")[0]);
        setInfoMsg("Account created and signed in. Verification email sent if enabled.");
        navigate("/dashboard");
      } else {
        await requestPasswordReset(email);
        setInfoMsg("Password reset instructions sent to your email address.");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Authentication failed";
      setErrorMsg(msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="wc-container" style={{ maxWidth: "460px", paddingBlock: "2.5rem" }}>
      <div className="wc-card" style={{ display: "grid", gap: "1.25rem" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-xl)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            {mode === "login" && "Sign in to WebCraft Academy"}
            {mode === "register" && "Create Student Account"}
            {mode === "reset" && "Reset Your Password"}
          </h1>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)", marginTop: "4px" }}>
            Independent Cloud Firestore storage isolates your progress, notes, flashcards, saved code, and exam history.
          </p>
        </div>

        {!isFirebaseReady && (
          <div className="wc-callout wc-callout--warning">
            Firebase SDK environment keys were not found in <code>.env.local</code>. Configure keys to sign in remotely.
          </div>
        )}

        <div style={{ display: "flex", gap: "6px", borderBottom: "1px solid var(--border-subtle)", paddingBottom: "8px" }}>
          <button
            type="button"
            className={`wc-btn wc-btn--sm ${mode === "login" ? "wc-btn--primary" : "wc-btn--ghost"}`}
            onClick={() => {
              setMode("login");
              setErrorMsg(null);
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={`wc-btn wc-btn--sm ${mode === "register" ? "wc-btn--primary" : "wc-btn--ghost"}`}
            onClick={() => {
              setMode("register");
              setErrorMsg(null);
            }}
          >
            Register
          </button>
          <button
            type="button"
            className={`wc-btn wc-btn--sm ${mode === "reset" ? "wc-btn--primary" : "wc-btn--ghost"}`}
            onClick={() => {
              setMode("reset");
              setErrorMsg(null);
            }}
          >
            Forgot Password
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} style={{ display: "grid", gap: "0.9rem" }}>
          {mode === "register" && (
            <div>
              <label htmlFor="auth-name" style={{ display: "block", fontSize: "var(--text-xs)", fontWeight: 600, marginBottom: "4px" }}>
                Full Name
              </label>
              <div style={{ position: "relative" }}>
                <UserIcon size={15} style={{ position: "absolute", left: "10px", top: "11px", color: "var(--text-muted)" }} />
                <input
                  id="auth-name"
                  className="wc-input"
                  style={{ paddingLeft: "32px" }}
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Asha Rao"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="auth-email" style={{ display: "block", fontSize: "var(--text-xs)", fontWeight: 600, marginBottom: "4px" }}>
              Email Address
            </label>
            <div style={{ position: "relative" }}>
              <Mail size={15} style={{ position: "absolute", left: "10px", top: "11px", color: "var(--text-muted)" }} />
              <input
                id="auth-email"
                className="wc-input"
                style={{ paddingLeft: "32px" }}
                type="email"
                autoComplete="email"
                required
                placeholder="student@example.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {mode !== "reset" && (
            <div>
              <label htmlFor="auth-pw" style={{ display: "block", fontSize: "var(--text-xs)", fontWeight: 600, marginBottom: "4px" }}>
                Password (min 8 characters)
              </label>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: "10px", top: "11px", color: "var(--text-muted)" }} />
                <input
                  id="auth-pw"
                  className="wc-input"
                  style={{ paddingLeft: "32px" }}
                  type="password"
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="wc-callout wc-callout--danger" role="alert" style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <AlertCircle size={16} />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="wc-callout wc-callout--success" role="status">
              {infoMsg}
            </div>
          )}

          <button type="submit" className="wc-btn wc-btn--primary" disabled={busy}>
            {busy
              ? "Working..."
              : mode === "login"
              ? "Sign In"
              : mode === "register"
              ? "Create Account"
              : "Send Reset Email"}
          </button>
        </form>
      </div>
    </div>
  );
}
