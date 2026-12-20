import { useEffect, useRef, useState } from "react";
import Avatar from "./Avatar.jsx";
import { AVATAR_COLORS, AVATAR_TOKENS } from "./avatarOptions.js";
import TokenIcon from "./hackopoly/TokenIcon.jsx";
import { changePassword, updateProfile } from "../services/profile";
import "./EditProfile.css";

const errorOf = (err, fallback) => err?.response?.data?.message || fallback;

// pop-up for your own profile: avatar look + username, and a separate password form
function EditProfile({ profile, onSaved, onClose }) {
  const [username, setUsername] = useState(profile.username);
  const [color, setColor] = useState(profile.avatarColor || AVATAR_COLORS[0]);
  const [token, setToken] = useState(profile.avatarToken || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  const [pw, setPw] = useState({ current: "", next: "", again: "" });
  const [pwSaving, setPwSaving] = useState(false);
  const [pwMessage, setPwMessage] = useState(null);

  const dialog = useRef(null);

  // open as a real modal: focus trapped, Escape closes
  useEffect(() => {
    const d = dialog.current;
    d.showModal();
    const cancel = (e) => { e.preventDefault(); onClose(); };
    d.addEventListener("cancel", cancel);
    return () => d.removeEventListener("cancel", cancel);
  }, [onClose]);

  async function saveLook(e) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      const user = await updateProfile({ username, avatarColor: color, avatarToken: token });
      onSaved(user);
      setMessage({ ok: true, text: "Saved!" });
    } catch (err) {
      setMessage({ ok: false, text: errorOf(err, "Unable to save") });
    } finally {
      setSaving(false);
    }
  }

  async function savePassword(e) {
    e.preventDefault();
    setPwMessage(null);
    if (pw.next !== pw.again) {
      setPwMessage({ ok: false, text: "The new passwords don't match" });
      return;
    }
    setPwSaving(true);
    try {
      await changePassword(pw.current, pw.next);
      setPw({ current: "", next: "", again: "" });
      setPwMessage({ ok: true, text: "Password changed" });
    } catch (err) {
      setPwMessage({ ok: false, text: errorOf(err, "Unable to change password") });
    } finally {
      setPwSaving(false);
    }
  }

  const changePw = (e) => setPw({ ...pw, [e.target.name]: e.target.value });

  return (
    <dialog
      ref={dialog}
      className="edit-profile"
      aria-labelledby="edit-profile-title"
      onClick={(e) => { if (e.target === dialog.current) onClose(); }}
    >
      <div className="edit-profile__card">
        <header className="edit-profile__head">
          <h2 id="edit-profile-title">Edit profile</h2>
          <button type="button" className="edit-profile__x" onClick={onClose} aria-label="Close">×</button>
        </header>

        {/* look + name */}
        <form className="edit-profile__section" onSubmit={saveLook}>
          <div className="edit-profile__preview">
            <Avatar className="edit-profile__avatar" name={username} color={color} token={token} />
            <b>{username || "…"}</b>
          </div>

          <fieldset>
            <legend>Colour</legend>
            <div className="edit-profile__swatches">
              {AVATAR_COLORS.map((c) => (
                <label key={c} className="edit-profile__swatch" style={{ "--swatch": c }}>
                  <input type="radio" name="color" value={c} checked={color === c} onChange={() => setColor(c)} />
                  <span className="sr-only">{c}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Icon</legend>
            <div className="edit-profile__tokens">
              <label className="edit-profile__token">
                <input type="radio" name="token" value="" checked={token === ""} onChange={() => setToken("")} />
                <span className="edit-profile__initials">Aa</span>
                <span className="sr-only">Initials</span>
              </label>
              {AVATAR_TOKENS.map((t) => (
                <label key={t} className="edit-profile__token">
                  <input type="radio" name="token" value={t} checked={token === t} onChange={() => setToken(t)} />
                  <TokenIcon token={t} />
                  <span className="sr-only">{t}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="edit-profile__field">
            <span>Username</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              minLength={3}
              maxLength={20}
              required
              autoComplete="username"
            />
          </label>

          <div className="edit-profile__actions">
            {message && <p className={`edit-profile__msg ${message.ok ? "is-ok" : ""}`} role="status">{message.text}</p>}
            <button className="hub__btn" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
          </div>
        </form>

        <hr />

        {/* password */}
        <form className="edit-profile__section" onSubmit={savePassword}>
          <h3>Change password</h3>
          <label className="edit-profile__field">
            <span>Current password</span>
            <input type="password" name="current" value={pw.current} onChange={changePw} required autoComplete="current-password" />
          </label>
          <div className="edit-profile__pair">
            <label className="edit-profile__field">
              <span>New password</span>
              <input type="password" name="next" value={pw.next} onChange={changePw} minLength={6} required autoComplete="new-password" />
            </label>
            <label className="edit-profile__field">
              <span>Repeat new password</span>
              <input type="password" name="again" value={pw.again} onChange={changePw} minLength={6} required autoComplete="new-password" />
            </label>
          </div>
          <div className="edit-profile__actions">
            {pwMessage && <p className={`edit-profile__msg ${pwMessage.ok ? "is-ok" : ""}`} role="status">{pwMessage.text}</p>}
            <button className="hub__btn hub__btn--white" disabled={pwSaving}>{pwSaving ? "Saving..." : "Change password"}</button>
          </div>
        </form>
      </div>
    </dialog>
  );
}

export default EditProfile;
