import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { clearSession, getStoredToken, getStoredUser, persistSession } from "./store/session";
import { fetchSession, login, register } from "./services/auth";
import { AccountPage } from "./pages/AccountPage";
import { AdminPage } from "./pages/AdminPage";
import { CartPage } from "./pages/CartPage";
import { CheckoutSuccessPage } from "./pages/CheckoutSuccessPage";
import { CatalogPage } from "./pages/CatalogPage";
import { HomePage } from "./pages/HomePage";
import { OrderDetailPage } from "./pages/OrderDetailPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { WishlistPage } from "./pages/WishlistPage";

export default function App() {
  const [session, setSession] = useState({
    token: null,
    user: null
  });
  const [sessionStatus, setSessionStatus] = useState("idle");

  useEffect(() => {
    const token = getStoredToken();
    const storedUser = getStoredUser();

    if (!token) {
      setSession({ token: null, user: null });
      setSessionStatus("guest");
      return;
    }

    setSession({
      token,
      user: storedUser
    });
    setSessionStatus("checking");

    fetchSession()
      .then((result) => {
        const restored = {
          token,
          user: result.user
        };
        persistSession(restored);
        setSession(restored);
        setSessionStatus("authenticated");
      })
      .catch(() => {
        clearSession();
        setSession({ token: null, user: null });
        setSessionStatus("guest");
      });
  }, []);

  async function handleLogin(credentials) {
    const result = await login(credentials);
    persistSession(result);
    setSession(result);
    setSessionStatus("authenticated");
  }

  async function handleRegister(payload) {
    const result = await register(payload);
    persistSession(result);
    setSession(result);
    setSessionStatus("authenticated");
  }

  function handleLogout() {
    clearSession();
    setSession({ token: null, user: null });
    setSessionStatus("guest");
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          element={
            <AppLayout
              user={session.user}
              onLogout={handleLogout}
              sessionStatus={sessionStatus}
            />
          }
        >
          <Route path="/" element={<HomePage />} />
          <Route
            path="/catalog"
            element={<CatalogPage isAuthenticated={Boolean(session.token)} />}
          />
          <Route
            path="/product/:productId"
            element={<ProductDetailPage isAuthenticated={Boolean(session.token)} />}
          />
          <Route
            path="/cart"
            element={<CartPage isAuthenticated={Boolean(session.token)} />}
          />
          <Route path="/checkout/success" element={<CheckoutSuccessPage />} />
          <Route
            path="/wishlist"
            element={<WishlistPage isAuthenticated={Boolean(session.token)} />}
          />
          <Route
            path="/orders"
            element={<OrdersPage isAuthenticated={Boolean(session.token)} />}
          />
          <Route
            path="/orders/:orderId"
            element={<OrderDetailPage isAuthenticated={Boolean(session.token)} />}
          />
          <Route
            path="/account"
            element={
              <AccountPage
                user={session.user}
                isAuthenticated={Boolean(session.token)}
                onLogin={handleLogin}
                onRegister={handleRegister}
              />
            }
          />
          <Route path="/admin" element={<AdminPage user={session.user} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
