
import { useEffect, useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "./firebase";
import "./App.css";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setCheckingAuth(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        setMessage("Welcome back!");
      } else {
        const credential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        await updateProfile(credential.user, {
          displayName: name
        });

        setMessage("Account created successfully!");
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
    setName("");
    setEmail("");
    setPassword("");
    setMessage("");
  };

  if (checkingAuth) {
    return <div className="loading-screen">Loading...</div>;
  }

  if (user) {
    return (
      <div className="dashboard-page">
        <nav className="navbar">
          <div className="brand">
            <span className="brand-icon">✦</span>
            AuthFlow
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Log out ↗
          </button>
        </nav>

        <main className="dashboard-content">
          <div className="welcome-icon">✦</div>
          <p className="eyebrow">YOUR PERSONAL SPACE</p>
          <h1>Welcome back,<br />
            <span>{user.displayName || user.email?.split("@")[0]}!</span>
          </h1>
          <p className="dashboard-description">
            You're successfully authenticated. Your account is ready!
          </p>

          <div className="user-card">
            <div className="avatar">
              {(user.displayName || user.email || "U")[0].toUpperCase()}
            </div>
            <div>
              <strong>{user.displayName || "User"}</strong>
              <p>{user.email}</p>
            </div>
            <span className="verified">✓ Verified session</span>
          </div>

          <button className="primary-btn" onClick={handleLogout}>
            Sign out of your account →
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <section className="left-panel">
        <div className="brand">
          <span className="brand-icon">✦</span>
          AuthFlow
        </div>

        <div className="left-content">
          <div className="decorative-circle">✦</div>
          <p className="eyebrow">SIMPLE. SECURE. SMART.</p>
          <h1>Your journey<br />starts <span>here.</span></h1>
          <p>
            A smarter way to manage your account.
            Secure authentication, made simple.
          </p>

          <div className="feature">
            <span>✓</span>
            Secure Firebase authentication
          </div>
          <div className="feature">
            <span>✓</span>
            Simple and seamless experience
          </div>
        </div>

        <p className="copyright">© 2026 AuthFlow. Built with Firebase.</p>
      </section>

      <section className="right-panel">
        <div className="auth-card">
          <div className="mobile-brand brand">
            <span className="brand-icon">✦</span>
            AuthFlow
          </div>

          <div className="form-heading">
            <p className="eyebrow">
              {isLogin ? "WELCOME BACK" : "GET STARTED"}
            </p>

            <h2>
              {isLogin ? "Sign in to your account" : "Create your account"}
            </h2>

            <p>
              {isLogin
                ? "Enter your details to continue."
                : "Join us! It only takes a minute."}
            </p>
          </div>

          <div className="tab-switch">
            <button
              className={isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(true);
                setMessage("");
              }}
              type="button"
            >
              Sign In
            </button>

            <button
              className={!isLogin ? "active" : ""}
              onClick={() => {
                setIsLogin(false);
                setMessage("");
              }}
              type="button"
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <div className="input-group">
                <label>Full name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            )}

            <div className="input-group">
              <label>Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  minLength={6}
                  required
                />
                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <button className="primary-btn" type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isLogin
                  ? "Sign In →"
                  : "Create Account →"}
            </button>
          </form>

          {message && (
            <div className="message" role="status">
              {message}
            </div>
          )}

          <p className="switch-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setMessage("");
              }}
            >
              {isLogin ? " Sign up" : " Sign in"}
            </button>
          </p>

          <p className="secure-note">
            ✧ Protected with Firebase Authentication
          </p>
        </div>
      </section>
    </div>
  );
}

export default App;
