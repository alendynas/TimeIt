import { useEffect, useRef, useState } from "react";
import { Link, useMatch, useNavigate } from "react-router-dom";
import raceCar from "../../assets/timeit-race-car.png";
import "./Login.css";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Login() {
  const isRegistering = Boolean(useMatch("/register"));
  const previousMode = useRef(isRegistering);
  const heading = useRef(null);

  useEffect(() => {
    if (previousMode.current !== isRegistering) {
      heading.current.focus();
      previousMode.current = isRegistering;
    }
  }, [isRegistering]);

  return (
    <main className="login-page">
      <section className="login-brand" aria-labelledby="login-title">
        <div className="login-stripe">
          <div className="login-brand-copy">
            <h1 className="login-title" id="login-title">TimeIt</h1>
            <p className="login-tagline">Your time, accounted for.</p>
          </div>
          <img
            className="login-car"
            src={raceCar}
            alt=""
            width="1946"
            height="808"
          />
        </div>
      </section>

      <section className="login-panel" aria-labelledby="login-heading">
        <div className="login-card">
          <h2 id="login-heading" ref={heading} tabIndex={-1}>
            {isRegistering ? "Create an account" : "Welcome back!"}
          </h2>
          <p className="login-intro">
            {isRegistering ? "Choose an email and password for TimeIt." : "Sign in to start tracking your tasks."}
          </p>

          <AccountForm key={isRegistering ? "register" : "login"} isRegistering={isRegistering} />

          <p className="login-account-prompt">
            {isRegistering ? "Already have an account?" : "Don’t have an account?"}{" "}
            <Link to={isRegistering ? "/login" : "/register"}>
              {isRegistering ? "Sign in" : "Register"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}

function AccountForm({ isRegistering }) {
  const { loginDemo } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

    function handleSubmit(event) {
    event.preventDefault();

    const { email, password, confirmPassword } = event.currentTarget.elements;

    if (isRegistering) {
      if (password.value !== confirmPassword.value) {
        setMessage("Your passwords don’t match. Please confirm your password again.");
        confirmPassword.focus();
        return;
      }

      setMessage("Demo complete. Registration fields passed validation.");
      return;
    }

    const emailMatches = email.value.trim().toLowerCase() === "demo@gmail.com";
    const passwordMatches = password.value === "123";

    if (!emailMatches || !passwordMatches) {
      setMessage("Incorrect email or password.");
      return;
    }

    loginDemo({
      email: email.value.trim().toLowerCase(),
    });

    navigate("/", { replace: true });
  }

  return (
    <>
      <form className="login-form" onSubmit={handleSubmit} onChange={() => setMessage("")}>
        {isRegistering && (
            <div className="login-field">
                <label htmlFor="register-fullname">Full Name</label>
                <input
                id="register-fullname"
                name="fullName"
                type="text"
                autoComplete="name"
                placeholder="Enter full name"
                required
            />
        </div>
        )}

        {isRegistering && (
            <div className="login-field">
                <label htmlFor="register-username">Username</label>
            <input
            id="register-username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="Choose a username"
            minLength={3}
            required
         />
        </div>
        )}

        <div className="login-field">
          <label htmlFor="login-email">Email address</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="you@example.com"
            required
          />
        </div>
        <div className="login-field">
          <label htmlFor="login-password">Password</label>
          <div className="login-password">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isRegistering ? "new-password" : "current-password"}
              required
            />
            <button
              className="login-password-toggle"
              type="button"
              aria-controls="login-password"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(visible => !visible)}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        {isRegistering && (
  <div className="login-field">
    <label htmlFor="register-confirm-password">Confirm password</label>
    <input
      id="register-confirm-password"
      name="confirmPassword"
      type="password"
      autoComplete="new-password"
      required
    />
  </div>
)}


        <button className="login-submit" type="submit">
          {isRegistering ? "Register" : "Sign in"}
        </button>
      </form>
      <p className="login-status" role="status">{message}</p>
    </>
  );
}