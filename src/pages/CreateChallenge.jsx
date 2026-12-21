import { useState } from "react";
import { createChallenge } from "../services/profile";
import { useNavigate } from "react-router-dom";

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

function CreateChallenge() {
      const navigate = useNavigate()
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: categories[0],
    difficulty: 1,
    mode: "game",
    flag: "",
    dynamicFlag: false,
    hints: "",
    files: ""
  });

  const [message, setMessage] = useState("");

  function handleChange(event) {
    const { name, value, checked, type } = event.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    try {
      await createChallenge({
        ...form,
        difficulty: Number(form.difficulty),
        hints: form.hints
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        files: form.files
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      });

      setMessage("Challenge created successfully.");

      setForm({
        title: "",
        description: "",
        category: categories[0],
        difficulty: 1,
        mode: "game",
        flag: "",
        dynamicFlag: false,
        hints: "",
        files: ""
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Could not create challenge."
      );
    }
  }

  return (
    <main>
      <h1>Create Challenge</h1>

      <form onSubmit={handleSubmit}>
        <input
          name="title"
          placeholder="Challenge title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Challenge description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <select name="category" value={form.category} onChange={handleChange}>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <input
          name="difficulty"
          type="number"
          min="1"
          max="5"
          value={form.difficulty}
          onChange={handleChange}
          required
        />

        <select name="mode" value={form.mode} onChange={handleChange}>
          <option value="game">Game</option>
          <option value="practice">Practice</option>
        </select>

        <label>
          Dynamic flag
          <input
            name="dynamicFlag"
            type="checkbox"
            checked={form.dynamicFlag}
            onChange={handleChange}
          />
        </label>

        {!form.dynamicFlag && (
          <input
            name="flag"
            placeholder="Correct flag"
            value={form.flag}
            onChange={handleChange}
            required
          />
        )}

        <input
          name="hints"
          placeholder="Hints separated by commas"
          value={form.hints}
          onChange={handleChange}
        />

        <input
          name="files"
          placeholder="File URLs separated by commas"
          value={form.files}
          onChange={handleChange}
        />

        <button type="submit">Create Challenge</button>

        <button
          type="button"
          onClick={() => {
            window.location.href = "/admin";
          }}
        >
          Cancel
        </button>
      </form>

      {message && <p>{message}</p>}
    </main>
  );
}

export default CreateChallenge;
