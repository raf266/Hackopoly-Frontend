import { useState } from "react";
import { Link, useNavigate } from "react-router";
import TokenIcon from "../components/hackopoly/TokenIcon";
import "./Auth.css";
import { signUp } from "../services/authService";

function Signup() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    passwordConf: "",
  });
  const [ submitting, setSubmitting ] = useState(false)

  const { username, password, passwordConf } = formData;

  function handleChange(event){
    setError("");
    setFormData({ ...formData, [event.target.name]: event.target.value });

  }


  async function handleSubmit(event){
    event.preventDefault();
    try {
      setSubmitting(true)
      await signUp(formData);
      navigate('/sign-in')
    } catch (err) {
      setError(err.response.data.message);
      setSubmitting(false)
    }
  }

  function isFormInvalid(){
    return !(username && password && password === passwordConf);
  };

  return (
    <main className="auth">
      <section className="auth__hero">
        <p className="auth__kicker">New player</p>
        <h1>Sign up</h1>
        <p className="auth__line">Claim your handle before you claim any servers.</p>
        <div className="auth__cast" aria-hidden="true">
          <TokenIcon token="usb" object className="auth__tok" />
          <TokenIcon token="key" object className="auth__tok" />
          <TokenIcon token="bot" object className="auth__tok" />
        </div>
      </section>

      <section className="auth__card">
        <form className="auth__form" onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            value={username}
            name="username"
            onChange={handleChange}
            required
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            name="password"
            onChange={handleChange}
            required
          />
          <label htmlFor="confirm">Confirm password</label>
          <input
            type="password"
            id="confirm"
            value={passwordConf}
            name="passwordConf"
            onChange={handleChange}
            required
          />
          <p className="auth__error" role="alert">
            {error || (passwordConf && password !== passwordConf ? "Passwords don't match yet." : "")}
          </p>
          <div className="auth__buttons">
            <button className="auth__pill auth__pill--dark" disabled={isFormInvalid() || submitting}>
              {submitting ? "Signing up..." : "Sign up"}
            </button>
            <button className="auth__pill" type="button" onClick={() => navigate("/")}>Cancel</button>
          </div>
        </form>
        <p className="auth__switch">Already have an account? <Link to="/sign-in">Sign in</Link></p>
      </section>
    </main>
  );
}
export default Signup;
