import { NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./auth";
import { LanguageSwitcher, useI18n } from "./i18n";
import AuctionDetailPage from "./pages/AuctionDetailPage";
import AuctionListPage from "./pages/AuctionListPage";
import ChatPage from "./pages/ChatPage";
import EvaluatePage from "./pages/EvaluatePage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

export default function App() {
  const { user, ready, logout } = useAuth();
  const { t } = useI18n();
  const location = useLocation();
  const chatLayout = location.pathname.startsWith("/chat");

  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="logo">
          Car Estimate
        </NavLink>
        <nav className="nav-links">
          <NavLink to="/evaluate">{t("nav.evaluate")}</NavLink>
          <NavLink to="/auction">{t("nav.auction")}</NavLink>
          {user && <NavLink to="/chat">{t("nav.chat")}</NavLink>}
        </nav>
        <div className="nav-auth">
          <LanguageSwitcher />
          {!ready ? null : user ? (
            <>
              <span className="who">
                {user.login}
                <small>{t(`role.${user.role}`)}</small>
              </span>
              <button type="button" className="btn ghost" onClick={logout}>
                {t("nav.logout")}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn ghost">
                {t("nav.login")}
              </NavLink>
              <NavLink to="/register" className="btn primary">
                {t("nav.register")}
              </NavLink>
            </>
          )}
        </div>
      </header>
      <main className={chatLayout ? "main-chat" : ""}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/evaluate" element={<EvaluatePage />} />
          <Route path="/auction" element={<AuctionListPage />} />
          <Route path="/auction/:id" element={<AuctionDetailPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}
