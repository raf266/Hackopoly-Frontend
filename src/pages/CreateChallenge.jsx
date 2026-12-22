import { useState } from "react";
import { createChallenge } from "../services/profile";
import { Link, useNavigate } from "react-router-dom";
import "./rooms/Hub.css";
import "./AdminDashboard.css";

const categories = [
  "Phishing Analysis",
  "Web Security",
  "Digital Forensics",
  "Cryptography",
  "OSINT",
  "Networking",
  "Cloud Security",
  "Log Analysis",
  "Mixed",
  "Advanced CTF",
  "Prompt Injection",
  "Secrets Exposure"
];

const levels = ["Beginner", "Easy", "Medium", "Hard", "Advanced"];

const emptyForm = {
  title: "",
  description: "",
  category: categories[0],
  difficulty: 1,
  mode: "game",
  flag: "",
  hints: "",
  files: ""
};

// one item per line, blank lines ignored
const lines = (text) =>
  text
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

function CreateChallenge() {
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState(null);
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage(null);
    setSaving(true);

    try {
      // dynamic flags are left out: nothing generates them for a new challenge yet
      await createChallenge({
        ...form,
        difficulty: Number(form.difficulty),
        hints: lines(form.hints),
        files: lines(form.files)
      });

      setMessage({ ok: true, text: `"${form.title}" was created.` });
      setForm(emptyForm);
    } catch (error) {
      setMessage({
        ok: false,
        text: error.response?.data?.message || "Could not create challenge."
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="hub admin">
      <div className="hub__ticker" aria-hidden="true">
        <div>{Array.from({ length: 6 }, (_, i) => <span key={i}>New challenge • Hide the flag • Write the hints • Root only • </span>)}</div>
      </div>

      <header className="hub__hero">
        <h1 className="hub__big">New Challenge</h1>
      </header>

      <section className="hub__rooms">
        <div className="hub__rooms-head">
          <h2>Details</h2>
          <Link className="hub__btn hub__btn--white admin__create" to="/admin">Back to dashboard</Link>
        </div>

        <form className="admin__form" onSubmit={handleSubmit}>
          <label className="admin__field admin__field--wide">
            <span>Title</span>
            <input name="title" value={form.title} onChange={handleChange} required />
          </label>

          <label className="admin__field">
            <span>Category</span>
            <select name="category" value={form.category} onChange={handleChange}>
              {categories.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>

          <label className="admin__field">
            <span>Difficulty</span>
            <select name="difficulty" value={form.difficulty} onChange={handleChange}>
              {levels.map((level, i) => (
                <option key={level} value={i + 1}>{i + 1} · {level}</option>
              ))}
            </select>
          </label>

          <label className="admin__field">
            <span>Mode</span>
            <select name="mode" value={form.mode} onChange={handleChange}>
              <option value="game">Game (multiplayer)</option>
              <option value="practice">Practice (Arena)</option>
            </select>
          </label>

          <label className="admin__field">
            <span>Flag</span>
            <input
              name="flag"
              placeholder="FLAG{answer}"
              value={form.flag}
              onChange={handleChange}
              autoComplete="off"
              required
            />
            <small>The whole flag players type. Upper and lower case count as the same.</small>
          </label>

          <label className="admin__field admin__field--wide">
            <span>Description</span>
            <textarea
              name="description"
              rows={8}
              placeholder={"What the player sees, with the evidence.\n\nFormat: FLAG{answer}"}
              value={form.description}
              onChange={handleChange}
              required
            />
          </label>

          <label className="admin__field">
            <span>Hints</span>
            <textarea name="hints" rows={4} value={form.hints} onChange={handleChange} />
            <small>One hint per line.</small>
          </label>

          <label className="admin__field">
            <span>File URLs</span>
            <textarea name="files" rows={4} value={form.files} onChange={handleChange} />
            <small>Optional. One link per line.</small>
          </label>

          {message && (
            <p
              className={`admin__message admin__field--wide${message.ok ? "" : " admin__message--error"}`}
              role={message.ok ? "status" : "alert"}
            >
              {message.text}
            </p>
          )}

          <div className="admin__actions admin__field--wide">
            <button type="button" className="hub__btn hub__btn--white" onClick={() => navigate("/admin")}>
              Cancel
            </button>
            <button type="submit" className="hub__btn" disabled={saving}>
              {saving ? "Creating..." : "Create Challenge"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}

export default CreateChallenge;
