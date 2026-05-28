import { useEffect, useState } from "react";
import {
  StickyNote,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  Check,
  X,
  Lock,
  User,
  ArrowRight,
  NotebookPen,
  BookOpen,
} from "lucide-react";

const API = "http://127.0.0.1:5000";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #0f0e17;
    color: #fffffe;
    min-height: 100vh;
  }

  .page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0f0e17;
    position: relative;
    overflow: hidden;
  }

  .page::before {
    content: '';
    position: fixed;
    top: -200px;
    right: -200px;
    width: 600px;
    height: 600px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,140,0,0.08) 0%, transparent 70%);
    pointer-events: none;
  }

  .page::after {
    content: '';
    position: fixed;
    bottom: -300px;
    left: -200px;
    width: 700px;
    height: 700px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,80,100,0.06) 0%, transparent 70%);
    pointer-events: none;
  }

  .auth-card {
    background: #1a1a2e;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 24px;
    padding: 48px 44px;
    width: 420px;
    position: relative;
    z-index: 1;
  }

  .auth-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 32px;
  }

  .auth-logo-icon {
    width: 42px;
    height: 42px;
    background: #ff8c00;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .auth-logo-text {
    font-family: 'DM Serif Display', serif;
    font-size: 22px;
    color: #fffffe;
    letter-spacing: -0.3px;
  }

  .auth-title {
    font-family: 'DM Serif Display', serif;
    font-size: 28px;
    color: #fffffe;
    margin-bottom: 6px;
    letter-spacing: -0.5px;
  }

  .auth-subtitle {
    font-size: 14px;
    color: rgba(255,255,255,0.45);
    margin-bottom: 32px;
  }

  .field-label {
    font-size: 12px;
    font-weight: 600;
    color: rgba(255,255,255,0.5);
    text-transform: uppercase;
    letter-spacing: 0.8px;
    margin-bottom: 8px;
    display: block;
  }

  .input-wrap {
    position: relative;
    margin-bottom: 16px;
  }

  .input-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.3);
    pointer-events: none;
  }

  .auth-input {
    width: 100%;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 13px 16px 13px 42px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    color: #fffffe;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
  }

  .auth-input::placeholder { color: rgba(255,255,255,0.2); }

  .auth-input:focus {
    border-color: #ff8c00;
    background: rgba(255,140,0,0.04);
  }

  .btn-primary {
    width: 100%;
    background: #ff8c00;
    color: #0f0e17;
    border: none;
    border-radius: 12px;
    padding: 14px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transition: background 0.2s, transform 0.1s;
    margin-top: 8px;
  }

  .btn-primary:hover { background: #e67e00; }
  .btn-primary:active { transform: scale(0.99); }

  .auth-switch {
    text-align: center;
    margin-top: 24px;
    font-size: 14px;
    color: rgba(255,255,255,0.4);
  }

  .auth-switch-btn {
    background: none;
    border: none;
    color: #ff8c00;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    padding: 0;
    margin-left: 4px;
  }

  .auth-switch-btn:hover { text-decoration: underline; }

  /* MAIN APP */

  .app {
    min-height: 100vh;
    background: #0f0e17;
    display: flex;
    flex-direction: column;
  }

  .topbar {
    background: #1a1a2e;
    border-bottom: 1px solid rgba(255,255,255,0.07);
    padding: 0 32px;
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  .topbar-brand {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .topbar-brand-icon {
    width: 34px;
    height: 34px;
    background: #ff8c00;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .topbar-brand-name {
    font-family: 'DM Serif Display', serif;
    font-size: 19px;
    color: #fffffe;
    letter-spacing: -0.3px;
  }

  .btn-logout {
    display: flex;
    align-items: center;
    gap: 7px;
    background: rgba(255,255,255,0.06);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 10px;
    padding: 8px 16px;
    color: rgba(255,255,255,0.6);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-logout:hover {
    background: rgba(255,80,80,0.12);
    border-color: rgba(255,80,80,0.3);
    color: #ff6b6b;
  }

  .main-content {
    flex: 1;
    max-width: 700px;
    width: 100%;
    margin: 0 auto;
    padding: 48px 24px;
  }

  .section-header {
    margin-bottom: 28px;
  }

  .section-title {
    font-family: 'DM Serif Display', serif;
    font-size: 32px;
    color: #fffffe;
    letter-spacing: -0.5px;
    margin-bottom: 4px;
  }

  .section-meta {
    font-size: 14px;
    color: rgba(255,255,255,0.35);
  }

  .compose-box {
    background: #1a1a2e;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 18px;
    padding: 20px;
    margin-bottom: 32px;
    display: flex;
    gap: 12px;
    align-items: flex-end;
  }

  .compose-input {
    flex: 1;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    border-radius: 12px;
    padding: 13px 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    color: #fffffe;
    outline: none;
    resize: none;
    transition: border-color 0.2s, background 0.2s;
    min-height: 48px;
  }

  .compose-input::placeholder { color: rgba(255,255,255,0.2); }

  .compose-input:focus {
    border-color: #ff8c00;
    background: rgba(255,140,0,0.04);
  }

  .btn-compose {
    background: #ff8c00;
    color: #0f0e17;
    border: none;
    border-radius: 12px;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.2s, transform 0.1s;
  }

  .btn-compose:hover { background: #e67e00; }
  .btn-compose:active { transform: scale(0.95); }

  .btn-compose.update {
    background: #22c55e;
    color: #fff;
  }

  .btn-compose.update:hover { background: #16a34a; }

  .btn-cancel {
    background: rgba(255,255,255,0.07);
    color: rgba(255,255,255,0.5);
    border: none;
    border-radius: 12px;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    flex-shrink: 0;
    transition: background 0.2s;
  }

  .btn-cancel:hover {
    background: rgba(255,80,80,0.12);
    color: #ff6b6b;
  }

  .notes-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .note-card {
    background: #1a1a2e;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 18px 20px;
    display: flex;
    align-items: flex-start;
    gap: 16px;
    transition: border-color 0.2s, transform 0.15s;
    position: relative;
  }

  .note-card:hover {
    border-color: rgba(255,255,255,0.16);
    transform: translateY(-1px);
  }

  .note-card.editing {
    border-color: #ff8c00;
    background: rgba(255,140,0,0.04);
  }

  .note-dot {
    width: 8px;
    height: 8px;
    background: #ff8c00;
    border-radius: 50%;
    margin-top: 6px;
    flex-shrink: 0;
  }

  .note-text {
    flex: 1;
    font-size: 15px;
    color: rgba(255,255,255,0.85);
    line-height: 1.6;
    word-break: break-word;
  }

  .note-actions {
    display: flex;
    gap: 6px;
    flex-shrink: 0;
    opacity: 0;
    transition: opacity 0.2s;
  }

  .note-card:hover .note-actions { opacity: 1; }

  .note-btn {
    width: 34px;
    height: 34px;
    border-radius: 9px;
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.15s;
  }

  .note-btn.edit {
    background: rgba(255,200,0,0.1);
    color: #fbbf24;
  }

  .note-btn.edit:hover {
    background: rgba(255,200,0,0.2);
  }

  .note-btn.del {
    background: rgba(255,80,80,0.1);
    color: #f87171;
  }

  .note-btn.del:hover {
    background: rgba(255,80,80,0.2);
  }

  .empty-state {
    text-align: center;
    padding: 64px 0;
    color: rgba(255,255,255,0.2);
  }

  .empty-state svg {
    opacity: 0.2;
    margin-bottom: 16px;
  }

  .empty-title {
    font-size: 16px;
    color: rgba(255,255,255,0.3);
    margin-bottom: 6px;
  }

  .empty-sub {
    font-size: 13px;
    color: rgba(255,255,255,0.2);
  }

  .error-msg {
    background: rgba(255,80,80,0.1);
    border: 1px solid rgba(255,80,80,0.2);
    border-radius: 10px;
    padding: 10px 14px;
    font-size: 14px;
    color: #f87171;
    margin-bottom: 16px;
  }
`;

export default function App() {
  // AUTH
  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authError, setAuthError] = useState("");

  // NOTES
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const authHeader = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  });

  // LOGIN
  const login = async () => {
    setAuthError("");
    try {
      const res = await fetch(`${API}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) { setAuthError(data.error || "Login failed"); return; }
      if (data.token) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
      }
    } catch {
      setAuthError("Backend not reachable");
    }
  };

  // SIGNUP
  const signup = async () => {
    setAuthError("");
    try {
      const res = await fetch(`${API}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) { setAuthError(data.error || "Signup failed"); return; }
      setMode("login");
      setAuthError("");
      setUsername("");
      setPassword("");
    } catch {
      setAuthError("Backend not reachable");
    }
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setNotes([]);
    setUsername("");
    setPassword("");
  };

  // FETCH NOTES
  const fetchNotes = async () => {
    try {
      const res = await fetch(`${API}/notes`, { headers: { Authorization: `Bearer ${token}` } });
      const data = await res.json();
      if (res.ok) setNotes(data);
    } catch {}
  };

  useEffect(() => { if (token) fetchNotes(); }, [token]);

  // ADD NOTE
  const addNote = async () => {
    if (!text.trim()) return;
    try {
      const res = await fetch(`${API}/notes`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ text }),
      });
      if (res.ok) { setText(""); fetchNotes(); }
    } catch {}
  };

  // UPDATE NOTE
  const updateNote = async () => {
    if (!text.trim()) return;
    try {
      const res = await fetch(`${API}/notes/${editId}`, {
        method: "PUT",
        headers: authHeader(),
        body: JSON.stringify({ text }),
      });
      if (res.ok) { setText(""); setEditId(null); fetchNotes(); }
    } catch {}
  };

  // DELETE NOTE
  const deleteNote = async (id) => {
    try {
      const res = await fetch(`${API}/notes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchNotes();
    } catch {}
  };

  const startEdit = (note) => { setEditId(note.id); setText(note.text); };
  const cancelEdit = () => { setEditId(null); setText(""); };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      editId ? updateNote() : addNote();
    }
    if (e.key === "Escape" && editId) cancelEdit();
  };

  // AUTH SCREEN
  if (!token) {
    return (
      <>
        <style>{styles}</style>
        <div className="page">
          <div className="auth-card">
            <div className="auth-logo">
              <div className="auth-logo-icon">
                <NotebookPen size={20} color="#0f0e17" strokeWidth={2.5} />
              </div>
              <span className="auth-logo-text">Notepad</span>
            </div>

            <h1 className="auth-title">
              {mode === "login" ? "Welcome back" : "Create account"}
            </h1>
            <p className="auth-subtitle">
              {mode === "login"
                ? "Sign in to access your notes"
                : "Start capturing your thoughts today"}
            </p>

            {authError && <div className="error-msg">{authError}</div>}

            <label className="field-label">Username</label>
            <div className="input-wrap">
              <span className="input-icon"><User size={16} /></span>
              <input
                className="auth-input"
                placeholder="your_username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <label className="field-label">Password</label>
            <div className="input-wrap" style={{ marginBottom: 24 }}>
              <span className="input-icon"><Lock size={16} /></span>
              <input
                className="auth-input"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (mode === "login" ? login() : signup())}
              />
            </div>

            <button className="btn-primary" onClick={mode === "login" ? login : signup}>
              {mode === "login" ? "Sign in" : "Create account"}
              <ArrowRight size={16} strokeWidth={2.5} />
            </button>

            <p className="auth-switch">
              {mode === "login" ? "Don't have an account?" : "Already have an account?"}
              <button
                className="auth-switch-btn"
                onClick={() => { setMode(mode === "login" ? "signup" : "login"); setAuthError(""); }}
              >
                {mode === "login" ? "Sign up" : "Sign in"}
              </button>
            </p>
          </div>
        </div>
      </>
    );
  }

  // MAIN APP
  return (
    <>
      <style>{styles}</style>
      <div className="app">
        {/* TOPBAR */}
        <header className="topbar">
          <div className="topbar-brand">
            <div className="topbar-brand-icon">
              <NotebookPen size={17} color="#0f0e17" strokeWidth={2.5} />
            </div>
            <span className="topbar-brand-name">Notepad</span>
          </div>
          <button className="btn-logout" onClick={logout}>
            <LogOut size={15} />
            Sign out
          </button>
        </header>

        {/* CONTENT */}
        <main className="main-content">
          <div className="section-header">
            <h2 className="section-title">My Notes</h2>
            <p className="section-meta">{notes.length} {notes.length === 1 ? "note" : "notes"}</p>
          </div>

          {/* COMPOSE */}
          <div className={`compose-box${editId ? " editing" : ""}`}>
            <textarea
              className="compose-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKey}
              placeholder={editId ? "Edit your note…" : "Write a new note… (Enter to save)"}
              rows={1}
            />
            {editId && (
              <button className="btn-cancel" onClick={cancelEdit} title="Cancel">
                <X size={18} />
              </button>
            )}
            <button
              className={`btn-compose${editId ? " update" : ""}`}
              onClick={editId ? updateNote : addNote}
              title={editId ? "Save changes" : "Add note"}
            >
              {editId ? <Check size={20} strokeWidth={2.5} /> : <Plus size={20} strokeWidth={2.5} />}
            </button>
          </div>

          {/* NOTES */}
          {notes.length === 0 ? (
            <div className="empty-state">
              <BookOpen size={48} />
              <p className="empty-title">No notes yet</p>
              <p className="empty-sub">Write something above to get started</p>
            </div>
          ) : (
            <div className="notes-list">
              {notes.map((note) => (
                <div key={note.id} className={`note-card${editId === note.id ? " editing" : ""}`}>
                  <div className="note-dot" />
                  <p className="note-text">{note.text}</p>
                  <div className="note-actions">
                    <button className="note-btn edit" onClick={() => startEdit(note)} title="Edit">
                      <Pencil size={15} />
                    </button>
                    <button className="note-btn del" onClick={() => deleteNote(note.id)} title="Delete">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}