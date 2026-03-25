import { NavLink, Outlet } from "react-router-dom";

export function AppLayout({ user, onLogout, sessionStatus }) {
  return (
    <div className="app-shell">
      <header className="site-header app-nav-shell">
        <div className="brand-lockup">
          <span className="brand-mark">SG</span>
          <div>
            <p className="eyebrow">client server commerce</p>
            <h1>ShopGood</h1>
          </div>
        </div>

        <nav className="top-nav app-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/catalog">Catalog</NavLink>
          <NavLink to="/cart">Cart</NavLink>
          <NavLink to="/wishlist">Wishlist</NavLink>
          <NavLink to="/orders">Orders</NavLink>
          <NavLink to="/account">Account</NavLink>
          {user?.role === "admin" ? <NavLink to="/admin">Admin</NavLink> : null}
        </nav>

        <div className="session-pill">
          {user ? (
            <>
              <span>{user.name}</span>
              <button type="button" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : sessionStatus === "checking" ? (
            <span>Checking session...</span>
          ) : (
            <span>Guest mode</span>
          )}
        </div>
      </header>

      <Outlet />
    </div>
  );
}
