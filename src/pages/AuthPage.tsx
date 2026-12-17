import { useMemo, useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  CheckCircle2,
  Code2,
  Eye,
  EyeOff,
  FlaskConical,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import {
  loginStudentAccount,
  registerStudentAccount,
  requestPasswordReset,
} from "../lib/firebase/auth";
import { updateStudentProfileFields } from "../lib/firebase/repositories";
import { useAuth } from "../hooks/useAuth";
import type { LearningMode } from "../types/curriculum";

type AuthMode = "login" | "register" | "reset";

function friendlyAuthError(raw: string): string {
  if (raw.includes("auth/email-already-in-use")) return "An account with this email already exists. Try signing in instead.";
  if (raw.includes("auth/invalid-credential") || raw.includes("auth/wrong-password") || raw.includes("auth/user-not-found")) {
    return "Incorrect email or password. Double-check your credentials or reset your password.";
  }
  if (raw.includes("auth/weak-password")) return "Password is too weak — include uppercase, numbers, and symbols (8+ chars).";
  if (raw.includes("auth/invalid-email")) return "Please enter a valid email address.";
  if (raw.includes("auth/too-many-requests")) return "Too many attempts. Wait a brief moment before trying again.";
  return raw;
}

export function AuthPage() {
  const { user, isFirebaseReady } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("register");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [institution, setInstitution] = useState("");
  const [studyFocus, setStudyFocus] = useState<LearningMode>("complete");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [infoMsg, setInfoMsg] = useState<string | null>(null);

  const pwdStrength = useMemo(() => {
    const checks = {
      len: password.length >= 8,
      upper: /[A-Z]/.test(password) && /[a-z]/.test(password),
      digit: /\d/.test(password),
      symbol: /[^A-Za-z0-9]/.test(password),
    };
    const score = Object.values(checks).filter(Boolean).length;
    const label = score <= 1 ? "Weak" : score === 2 ? "Fair" : score === 3 ? "Good" : "Strong";
    const color =
      score <= 1 ? "var(--status-danger)" : score === 2 ? "var(--status-warning)" : "var(--status-success)";
    return { checks, score, label, color };
  }, [password]);

  if (user) {
    return (
      <div className="wc-container" style={{ maxWidth: "500px", paddingBlock: "2.5rem" }}>
        <div className="wc-card" style={{ display: "grid", gap: "1rem", borderTop: "3px solid var(--status-success)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--status-success)" }}>
            <CheckCircle2 size={22} />
            <strong style={{ fontSize: "var(--text-md)" }}>Signed in as {user.displayName || user.email}</strong>
          </div>
          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
            Account Email: <code>{user.email}</code> &bull; Verification:{" "}
            <span className={`wc-badge ${user.emailVerified ? "wc-badge--success" : ""}`}>
              {user.emailVerified ? "Verified" : "Optional during study"}
            </span>
          </p>
          <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
            <button type="button" className="wc-btn wc-btn--primary" onClick={() => navigate("/dashboard")}>
              Continue to Dashboard
            </button>
            <Link to="/learn/m01-l01" className="wc-btn">Resume Studio</Link>
          </div>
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
        if (!displayName.trim()) {
          throw new Error("Please enter your full name.");
        }
        if (password.length < 8) {
          throw new Error("Password must be at least 8 characters.");
        }
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }
        const createdUser = await registerStudentAccount(email, password, displayName.trim());
        await updateStudentProfileFields(createdUser.uid, {
          displayName: displayName.trim().slice(0, 100),
          institution: institution.trim().slice(0, 160),
          learningMode: studyFocus,
        });
        navigate("/dashboard");
      } else {
        await requestPasswordReset(email);
        setInfoMsg("Password reset instructions sent to your email address.");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Authentication failed";
      setErrorMsg(friendlyAuthError(msg));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="wc-auth-grid">
      {/* Showcase Column */}
      <aside className="wc-card" style={{ display: "grid", gap: "1.25rem", alignContent: "space-between", background: "var(--bg-subtle)" }}>
        <div style={{ display: "grid", gap: "1rem" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            <span className="wc-badge wc-subj-html">HTML5</span>
            <span className="wc-badge wc-subj-css">CSS3</span>
            <span className="wc-badge wc-subj-javascript">JavaScript</span>
            <span className="wc-badge wc-subj-browser">Browser APIs</span>
            <span className="wc-badge wc-subj-security">Security</span>
          </div>

          <h1 style={{ fontSize: "clamp(1.6rem, 2.2vw, 2.15rem)", lineHeight: 1.15 }}>
            Build Real Web Fluency in an Interactive Cloud Workspace
          </h1>

          <p style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>
            Create a private student account to sync your interactive code workspaces, lesson mastery scores, flashcards, project builds, and timed exam analytics across devices.
          </p>

          <div style={{ display: "grid", gap: "0.65rem", marginTop: "0.25rem" }}>
            <div className="card" style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.75rem" }}>
              <Code2 size={18} style={{ color: "var(--track-html)", flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ fontSize: "var(--text-sm)" }}>296 Hands-On Full-Stack &amp; Web Lessons</strong>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>HTML5, CSS3, JavaScript, Node.js, Databases, DevOps, and Security.</div>
              </div>
            </div>
            <div className="card" style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.75rem" }}>
              <FlaskConical size={18} style={{ color: "var(--track-css)", flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ fontSize: "var(--text-sm)" }}>42 Animated Visual Simulators</strong>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Explore Event Loop, Flexbox, Express Middleware, SQL Transactions &amp; Docker CI.</div>
              </div>
            </div>
            <div className="card" style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.75rem" }}>
              <GraduationCap size={18} style={{ color: "var(--track-exam)", flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ fontSize: "var(--text-sm)" }}>1,212 Drills &amp; Timed Exam Center</strong>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Practice 20 exam formats, automated flashcards, and 30 multi-file capstones.</div>
              </div>
            </div>
            <div className="card" style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", padding: "0.75rem" }}>
              <ShieldCheck size={18} style={{ color: "var(--track-security)", flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong style={{ fontSize: "var(--text-sm)" }}>Isolated Data &amp; Sandbox Protection</strong>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--text-secondary)" }}>Strict per-student Firestore ownership rules and null-origin code execution.</div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem", fontSize: "var(--text-xs)", color: "var(--text-muted)", borderTop: "1px solid var(--border-subtle)", paddingTop: "0.75rem" }}>
          <span>Want to look around first?</span>
          <Link to="/learn/m01-l01" style={{ fontWeight: 600 }}>Explore interactive preview &rarr;</Link>
        </div>
      </aside>

      {/* Form Column (appears first on mobile viewports) */}
      <div className="wc-card wc-auth-form-col" style={{ display: "grid", gap: "1.1rem", alignContent: "start" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.5rem" }}>
          <div>
            <span className="wc-badge wc-badge--accent"><Sparkles size={12} /> Student Portal</span>
            <h2 style={{ fontSize: "var(--text-xl)", marginTop: "0.35rem" }}>
              {mode === "register" && "Create Your Free Account"}
              {mode === "login" && "Welcome Back"}
              {mode === "reset" && "Reset Your Password"}
            </h2>
          </div>
        </div>

        {!isFirebaseReady && (
          <div className="wc-callout wc-callout--warning">
            Cloud authentication keys are not configured in `.env.local`. Add environment keys to enable live sync.
          </div>
        )}

        <div style={{ display: "flex", gap: "6px", background: "var(--bg-subtle)", padding: "4px", borderRadius: "var(--radius-sm)" }}>
          {(["register", "login", "reset"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              style={{ flex: 1 }}
              className={`wc-btn wc-btn--sm ${mode === tab ? "wc-btn--primary" : "wc-btn--ghost"}`}
              onClick={() => {
                setMode(tab);
                setErrorMsg(null);
                setInfoMsg(null);
              }}
            >
              {tab === "register" ? "Sign Up" : tab === "login" ? "Sign In" : "Forgot Password"}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} style={{ display: "grid", gap: "0.9rem" }}>
          {mode === "register" && (
            <>
              <div className="lab-grid">
                <label className="lab-field">
                  <span>Full Name</span>
                  <div style={{ position: "relative" }}>
                    <UserIcon size={15} style={{ position: "absolute", left: 10, top: 11, color: "var(--text-muted)" }} />
                    <input
                      className="wc-input"
                      style={{ paddingLeft: "2rem" }}
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="e.g. Ananya Sharma"
                    />
                  </div>
                </label>

                <label className="lab-field">
                  <span>College / Program (optional)</span>
                  <input
                    className="wc-input"
                    value={institution}
                    onChange={(e) => setInstitution(e.target.value)}
                    placeholder="e.g. B.Tech CSE"
                  />
                </label>
              </div>

              <label className="lab-field">
                <span>Primary Study Focus</span>
                <select className="wc-select" value={studyFocus} onChange={(e) => setStudyFocus(e.target.value as LearningMode)}>
                  <option value="complete">Complete Curriculum (Step-by-Step Mastery)</option>
                  <option value="crash">Crash Course (High-Yield Core Essentials)</option>
                  <option value="advanced">Advanced Engineering (Modern CSS &amp; Async Internals)</option>
                  <option value="exam">University Exam &amp; Viva Readiness</option>
                </select>
              </label>
            </>
          )}

          <label className="lab-field">
            <span>Email Address</span>
            <div style={{ position: "relative" }}>
              <Mail size={15} style={{ position: "absolute", left: 10, top: 11, color: "var(--text-muted)" }} />
              <input
                type="email"
                className="wc-input"
                style={{ paddingLeft: "2rem" }}
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                autoComplete="email"
              />
            </div>
          </label>

          {mode !== "reset" && (
            <label className="lab-field">
              <span>Password</span>
              <div style={{ position: "relative" }}>
                <Lock size={15} style={{ position: "absolute", left: 10, top: 11, color: "var(--text-muted)" }} />
                <input
                  type={showPassword ? "text" : "password"}
                  className="wc-input"
                  style={{ paddingLeft: "2rem", paddingRight: "2.4rem" }}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === "register" ? "Minimum 8 characters" : "Enter your password"}
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  style={{ position: "absolute", right: 8, top: 7, background: "transparent", border: 0, padding: "4px", color: "var(--text-muted)", cursor: "pointer" }}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </label>
          )}

          {mode === "register" && (
            <>
              <div style={{ display: "grid", gap: "0.35rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "var(--text-xs)" }}>
                  <span style={{ color: "var(--text-muted)" }}>Password Strength</span>
                  <strong style={{ color: password.length > 0 ? pwdStrength.color : "var(--text-muted)" }}>
                    {password.length > 0 ? pwdStrength.label : "Enter 8+ characters"}
                  </strong>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "4px" }}>
                  {[1, 2, 3, 4].map((bar) => (
                    <div
                      key={bar}
                      style={{
                        height: 5,
                        borderRadius: 4,
                        background: password.length > 0 && pwdStrength.score >= bar ? pwdStrength.color : "var(--bg-subtle)",
                        transition: "background 150ms ease",
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.35rem", fontSize: "0.7rem", color: "var(--text-muted)" }}>
                  <span className={pwdStrength.checks.len ? "wc-badge wc-badge--success" : "wc-badge"}>8+ chars</span>
                  <span className={pwdStrength.checks.upper ? "wc-badge wc-badge--success" : "wc-badge"}>A-Z &amp; a-z</span>
                  <span className={pwdStrength.checks.digit ? "wc-badge wc-badge--success" : "wc-badge"}>0-9</span>
                  <span className={pwdStrength.checks.symbol ? "wc-badge wc-badge--success" : "wc-badge"}>Symbol</span>
                </div>
              </div>

              <label className="lab-field">
                <span>Confirm Password</span>
                <div style={{ position: "relative" }}>
                  <Lock size={15} style={{ position: "absolute", left: 10, top: 11, color: "var(--text-muted)" }} />
                  <input
                    type={showPassword ? "text" : "password"}
                    className="wc-input"
                    style={{ paddingLeft: "2rem", paddingRight: "2.4rem" }}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide confirm password" : "Show confirm password"}
                    style={{ position: "absolute", right: 8, top: 7, background: "transparent", border: 0, padding: "4px", color: "var(--text-muted)", cursor: "pointer" }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>
            </>
          )}

          {errorMsg && (
            <div className="wc-callout wc-callout--danger" style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
              <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{errorMsg}</span>
            </div>
          )}

          {infoMsg && (
            <div className="wc-callout wc-callout--success" style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
              <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{infoMsg}</span>
            </div>
          )}

          <button type="submit" className="wc-btn wc-btn--primary" disabled={busy || !isFirebaseReady} style={{ minHeight: "42px" }}>
            {busy
              ? "Working..."
              : mode === "register"
                ? "Create Free Student Account"
                : mode === "login"
                  ? "Sign In to Studio"
                  : "Send Reset Link"}
          </button>
        </form>
      </div>
    </div>
  );
}
