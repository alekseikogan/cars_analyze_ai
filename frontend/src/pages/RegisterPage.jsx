import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerAccount } from "../api";
import { useAuth } from "../auth";
import { useI18n } from "../i18n";

export default function RegisterPage() {
  const navigate = useNavigate();
  const { saveAuth } = useAuth();
  const { t } = useI18n();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("support");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setError("");
    setPending(true);
    try {
      const data = await registerAccount({ login, password, role });
      saveAuth(data);
      navigate("/chat");
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="page auth-page">
      <form className="card auth-card" onSubmit={onSubmit}>
        <p className="eyebrow">{t("register.eyebrow")}</p>
        <h1>{t("register.title")}</h1>
        <label className="field">
          <span>{t("auth.login")}</span>
          <input
            value={login}
            minLength={3}
            onChange={(event) => setLogin(event.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>{t("auth.password")}</span>
          <input
            type="password"
            minLength={6}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
        </label>
        <label className="field">
          <span>{t("auth.role")}</span>
          <select value={role} onChange={(event) => setRole(event.target.value)}>
            <option value="support">{t("role.support")}</option>
            <option value="auction_manager">{t("role.auction_manager")}</option>
          </select>
        </label>
        <p className="muted small">
          {t("register.roleHint")}
        </p>
        {error && <p className="error">{error}</p>}
        <button className="btn primary" type="submit" disabled={pending}>
          {pending ? t("register.pending") : t("register.submit")}
        </button>
        <p className="muted small">
          {t("register.haveAccount")} <Link to="/login">{t("register.toLogin")}</Link>
        </p>
      </form>
    </div>
  );
}
