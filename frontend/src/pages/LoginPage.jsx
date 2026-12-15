import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAccount } from "../api";
import { useAuth } from "../auth";
import { useI18n } from "../i18n";

export default function LoginPage() {
  const navigate = useNavigate();
  const { saveAuth } = useAuth();
  const { t } = useI18n();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const data = await loginAccount({ login, password });
      saveAuth(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="page auth-page">
      <form className="card auth-card" onSubmit={onSubmit}>
        <p className="eyebrow">{t("login.eyebrow")}</p>
        <h1>{t("login.title")}</h1>
        <label className="field">
          <span>{t("auth.login")}</span>
          <input value={login} onChange={(event) => setLogin(event.target.value)} required />
        </label>
        <label className="field">
          <span>{t("auth.password")}</span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn primary" type="submit" disabled={pending}>
          {pending ? t("login.pending") : t("login.submit")}
        </button>
        <p className="muted small">
          {t("login.noAccount")} <Link to="/register">{t("login.toRegister")}</Link>
        </p>
        <p className="muted small">
          {t("login.demo")}
        </p>
      </form>
    </div>
  );
}
