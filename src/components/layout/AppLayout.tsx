import {
  Bot,
  ExternalLink,
  Home,
  Menu,
  PackageSearch,
  X,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: Home, end: true },
  { to: "/promocoes", label: "Promoções", icon: PackageSearch },
];

export function AppLayout() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuAberto ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <Bot size={24} />
          </div>
          <div>
            <strong>PromoBot</strong>
            <span>Afiliados Shopee</span>
          </div>
        </div>

        <button
          className="sidebar-close"
          type="button"
          aria-label="Fechar menu"
          onClick={() => setMenuAberto(false)}
        >
          <X size={22} />
        </button>

        <nav className="nav-list">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setMenuAberto(false)}
              className={({ isActive }) =>
                `nav-link ${isActive ? "nav-link-active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <a
          className="sidebar-docs"
          href="http://localhost:8080/swagger-ui.html"
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={17} />
          Swagger da API
        </a>
      </aside>

      {menuAberto && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Fechar menu"
          onClick={() => setMenuAberto(false)}
        />
      )}

      <div className="main-area">
        <header className="topbar">
          <button
            className="menu-button"
            type="button"
            aria-label="Abrir menu"
            onClick={() => setMenuAberto(true)}
          >
            <Menu size={22} />
          </button>

          <div className="topbar-title">
            <span className="status-dot" />
            Backend em localhost:8080
          </div>
        </header>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
