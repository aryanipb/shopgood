import { useEffect, useState } from "react";
import { fetchProfile, saveAddress } from "../services/account";

export function AccountPage({ user, onLogin, onRegister, isAuthenticated }) {
  const [loginForm, setLoginForm] = useState({ email: "demo@shopgood.app", password: "demo12345" });
  const [registerForm, setRegisterForm] = useState({ name: "", email: "", password: "" });
  const [addressForm, setAddressForm] = useState({
    fullName: "",
    line1: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India"
  });
  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      setProfile(null);
      return;
    }

    fetchProfile()
      .then((data) => {
        setProfile(data.user);
        const address = data.user.addresses?.[0];
        if (address) {
          setAddressForm({
            fullName: address.fullName || "",
            line1: address.line1 || "",
            city: address.city || "",
            state: address.state || "",
            postalCode: address.postalCode || "",
            country: address.country || "India"
          });
        }
      })
      .catch((error) => setMessage(error.message));
  }, [isAuthenticated]);

  async function handleLogin(event) {
    event.preventDefault();
    try {
      await onLogin(loginForm);
      setMessage("Logged in.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    try {
      await onRegister(registerForm);
      setMessage("Account created and logged in.");
      setRegisterForm({ name: "", email: "", password: "" });
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleSaveAddress(event) {
    event.preventDefault();
    try {
      const data = await saveAddress(addressForm);
      setProfile(data.user);
      setMessage("Default shipping address saved.");
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main>
      <section className="info-strip page-header">
        <div>
          <p className="eyebrow">Account</p>
          <h2>{user ? `Welcome back, ${user.name}.` : "Authentication starter"}</h2>
        </div>
        <p>
          Demo customer: `demo@shopgood.app` / `demo12345` | Demo admin:
          `admin@shopgood.app` / `demo12345`
        </p>
      </section>

      {message ? <p className="feedback-banner">{message}</p> : null}

      {!isAuthenticated ? (
        <section className="auth-grid">
          <form className="catalog-section auth-form" onSubmit={handleLogin}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">Login</p>
                <h2>Use the demo accounts</h2>
              </div>
            </div>
            <input
              value={loginForm.email}
              onChange={(event) => setLoginForm((current) => ({ ...current, email: event.target.value }))}
              placeholder="Email"
              type="email"
            />
            <input
              value={loginForm.password}
              onChange={(event) =>
                setLoginForm((current) => ({ ...current, password: event.target.value }))
              }
              placeholder="Password"
              type="password"
            />
            <button type="submit">Login</button>
          </form>

          <form className="catalog-section auth-form" onSubmit={handleRegister}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">Register</p>
                <h2>Create a new customer</h2>
              </div>
            </div>
            <input
              value={registerForm.name}
              onChange={(event) =>
                setRegisterForm((current) => ({ ...current, name: event.target.value }))
              }
              placeholder="Full name"
              type="text"
            />
            <input
              value={registerForm.email}
              onChange={(event) =>
                setRegisterForm((current) => ({ ...current, email: event.target.value }))
              }
              placeholder="Email"
              type="email"
            />
            <input
              value={registerForm.password}
              onChange={(event) =>
                setRegisterForm((current) => ({ ...current, password: event.target.value }))
              }
              placeholder="Password"
              type="password"
            />
            <button type="submit">Register</button>
          </form>
        </section>
      ) : (
        <section className="auth-grid">
          <section className="catalog-section">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Profile</p>
                <h2>Account summary</h2>
              </div>
            </div>
            <div className="stack-card">
              <p>{profile?.name || user?.name}</p>
              <p>{profile?.email || user?.email}</p>
              <p>{profile?.role || user?.role}</p>
            </div>
          </section>

          <form className="catalog-section auth-form" onSubmit={handleSaveAddress}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">Address</p>
                <h2>Default shipping address</h2>
              </div>
            </div>
            <input
              value={addressForm.fullName}
              onChange={(event) =>
                setAddressForm((current) => ({ ...current, fullName: event.target.value }))
              }
              placeholder="Full name"
              type="text"
            />
            <input
              value={addressForm.line1}
              onChange={(event) =>
                setAddressForm((current) => ({ ...current, line1: event.target.value }))
              }
              placeholder="Address line"
              type="text"
            />
            <input
              value={addressForm.city}
              onChange={(event) =>
                setAddressForm((current) => ({ ...current, city: event.target.value }))
              }
              placeholder="City"
              type="text"
            />
            <input
              value={addressForm.state}
              onChange={(event) =>
                setAddressForm((current) => ({ ...current, state: event.target.value }))
              }
              placeholder="State"
              type="text"
            />
            <input
              value={addressForm.postalCode}
              onChange={(event) =>
                setAddressForm((current) => ({ ...current, postalCode: event.target.value }))
              }
              placeholder="Postal code"
              type="text"
            />
            <input
              value={addressForm.country}
              onChange={(event) =>
                setAddressForm((current) => ({ ...current, country: event.target.value }))
              }
              placeholder="Country"
              type="text"
            />
            <button type="submit">Save Address</button>
          </form>
        </section>
      )}
    </main>
  );
}
