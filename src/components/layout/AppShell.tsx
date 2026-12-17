import { useState, type ReactNode } from "react";
import { NavLink, Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Map,
  BookOpen,
  Code2,
  FlaskConical,
  Target,
  GraduationCap,
  Library,
  FolderGit2,
  StickyNote,
  Repeat,
  BarChart3,
  Settings,
  ShieldCheck,
  Palette,
  Search,
  LogOut,
  LogIn,
  Menu,
  X,
} from "lucide-react";
import { THEME_OPTIONS, useTheme, type Theme } from "../../hooks/useTheme";
import { useAuth } from "../../hooks/useAuth";
import { useStudentStore } from "../../hooks/useStudentStore";
import type { LearningMode } from "../../types/curriculum";

interface NavItem {
  to: string;
  label: string;
  icon: ReactNode;
  adminOnly?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
  { to: "/roadmap", label: "Curriculum", icon: <Map size={16} /> },
  { to: "/learn", label: "Lessons", icon: <BookOpen size={16} /> },
  { to: "/playground", label: "Coding Studio", icon: <Code2 size={16} /> },
  { to: "/labs", label: "Visual Labs", icon: <FlaskConical size={16} /> },
  { to: "/practice", label: "Practice Arena", icon: <Target size={16} /> },
  { to: "/exams", label: "Exam Center", icon: <GraduationCap size={16} /> },
  { to: "/projects", label: "Projects", icon: <FolderGit2 size={16} /> },
  { to: "/reference", label: "Reference", icon: <Library size={16} /> },
  { to: "/notes", label: "Notes & Saved", icon: <StickyNote size={16} /> },
  { to: "/revision", label: "Flashcards", icon: <Repeat size={16} /> },
  { to: "/analytics", label: "Analytics", icon: <BarChart3 size={16} /> },
  { to: "/settings", label: "Settings", icon: <Settings size={16} /> },
  { to: "/admin", label: "Admin", icon: <ShieldCheck size={16} />, adminOnly: true },
];

export function AppShell({
  children,
  onOpenSearch,
}: {
  children: ReactNode;
  onOpenSearch: () => void;
}) {
  const { theme, setTheme } = useTheme();
  const { user, profile, isAdmin, logout } = useAuth();
  const { learningMode, setLearningMode } = useStudentStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleModeChange = (mode: LearningMode) => {
    void setLearningMode(mode);
  };

  return (
    <div
      style={{
        minHeight: "100dvh",
        display: "grid",
        gridTemplateRows: "56px 1fr",
      }}
    >
      {/* Top Bar */}
      <header
        className="wc-top-header"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingInline: "1rem",
          gap: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", minWidth: 0 }}>
          <button
            type="button"
            className="wc-btn wc-btn--ghost wc-btn--sm mobile-only-nav-btn"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((o) => !o)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.45rem",
              fontWeight: 700,
              fontSize: "0.95rem",
              letterSpacing: "-0.02em",
              minWidth: 0,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "6px",
                background: "var(--text-primary)",
                color: "var(--bg-canvas)",
                display: "grid",
                placeItems: "center",
                fontFamily: "var(--font-mono)",
                fontSize: "0.75rem",
                flexShrink: 0,
              }}
            >
              &lt;/&gt;
            </span>
            <span className="wc-brand-text" style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>WebCraft Academy</span>
          </Link>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", flexShrink: 0 }}>
          <button
            type="button"
            className="wc-btn wc-btn--sm wc-header-search"
            onClick={onOpenSearch}
            title="Global Search (Ctrl+K)"
            aria-label="Global Search"
          >
            <Search size={14} />
            <span className="wc-hide-mobile">Search</span>
            <kbd className="wc-hide-mobile" style={{ fontSize: "0.68rem", padding: "1px 5px", border: "1px solid var(--border-subtle)", borderRadius: "4px" }}>
              Ctrl K
            </kbd>
          </button>

          <select
            aria-label="Study mode"
            className="wc-select wc-hide-mobile"
            style={{ width: "auto", minHeight: "30px", padding: "2px 8px", fontSize: "0.75rem" }}
            value={learningMode}
            onChange={(e) => handleModeChange(e.target.value as LearningMode)}
          >
            <option value="complete">Complete Course</option>
            <option value="crash">Crash Course</option>
            <option value="advanced">Advanced Mode</option>
            <option value="exam">Examination Mode</option>
          </select>

          <label style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
            <Palette size={14} className="wc-hide-mobile" style={{ color: "var(--accent-primary)" }} />
            <select
              aria-label="Color theme mode"
              className="wc-select"
              style={{ width: "auto", minHeight: "30px", padding: "2px 8px", fontSize: "0.75rem" }}
              value={theme}
              onChange={(e) => setTheme(e.target.value as Theme)}
            >
              {THEME_OPTIONS.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </label>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Link
                to="/settings"
                className="wc-badge wc-badge--accent"
                title={profile?.email ?? user.email ?? "Student account"}
              >
                {profile?.displayName ?? user.displayName ?? "Student"}
              </Link>
              <button
                type="button"
                className="wc-btn wc-btn--sm wc-btn--ghost"
                onClick={() => {
                  void logout().then(() => navigate("/"));
                }}
                aria-label="Log out"
                title="Log out"
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <Link to="/auth" className="wc-btn wc-btn--primary wc-btn--sm">
              <LogIn size={14} /> Sign In
            </Link>
          )}
        </div>
      </header>

      {/* Main Body with Responsive Sidebar */}
      <div
        className="wc-app-body"
        style={{
          display: "grid",
          gridTemplateColumns: "220px minmax(0, 1fr)",
          minHeight: 0,
        }}
      >
        <nav
          aria-label="Platform navigation"
          className={`wc-sidebar ${mobileMenuOpen ? "is-open" : ""}`}
          style={{
            borderRight: "1px solid var(--border-subtle)",
            background: "var(--bg-surface)",
            padding: "0.75rem",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
            overflowY: "auto",
            position: "sticky",
            top: "56px",
            height: "calc(100dvh - 56px)",
            alignSelf: "start",
          }}
        >
          {NAV_ITEMS.filter((item) => !item.adminOnly || isAdmin).map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileMenuOpen(false)}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                padding: "0.5rem 0.65rem",
                borderRadius: "var(--radius-sm)",
                fontSize: "0.84rem",
                fontWeight: isActive ? 600 : 500,
                background: isActive ? "var(--accent-soft)" : "transparent",
                color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
              })}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}

          <div
            style={{
              marginTop: "auto",
              paddingTop: "1rem",
              borderTop: "1px solid var(--border-subtle)",
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              lineHeight: 1.45,
            }}
          >
            <div>Tracks A–E &bull; 26 FSD Modules</div>
            <div>42 Simulators &amp; Live Studio</div>
            <div className="mono" style={{ marginTop: "4px" }}>
              Route: {location.pathname}
            </div>
          </div>
        </nav>

        <main
          id="main-content"
          tabIndex={-1}
          style={{
            padding: "1.25rem clamp(0.85rem, 2vw, 1.75rem)",
            minWidth: 0,
            overflowX: "clip",
          }}
        >
          {children}
        </main>
      </div>

      <style>{`
        .mobile-only-nav-btn { display: none; }
        .wc-header-search { color: var(--text-muted); gap: 0.45rem; }
        @media (max-width: 767px) {
          .wc-hide-mobile { display: none !important; }
          .wc-brand-text { max-width: 110px; font-size: 0.85rem; }
        }
        @media (max-width: 420px) {
          .wc-top-header { padding-inline: 0.5rem !important; gap: 0.35rem !important; }
          .wc-brand-text { display: none !important; }
        }
        @media (max-width: 1023px) {
          .mobile-only-nav-btn { display: inline-flex; }
          .wc-app-body { grid-template-columns: minmax(0, 1fr) !important; }
          .wc-sidebar {
            display: none !important;
            position: fixed;
            top: 56px;
            left: 0;
            bottom: 0;
            width: 240px;
            z-index: 60;
            box-shadow: var(--shadow-popover);
          }
          .wc-sidebar.is-open { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
