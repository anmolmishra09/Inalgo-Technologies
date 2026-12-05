import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import SEO from "../components/SEO";
import "./SignIn.css";

function SignIn() {
  const navigate = useNavigate();

  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState({
    type: "",
    text: "",
  });

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (statusMessage.text) {
      setStatusMessage({
        type: "",
        text: "",
      });
    }
  };
    // Email Login - Backend Integration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsLoading(true);
    setStatusMessage({ type: "", text: "" });

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      if (!data.token || !data.user) {
        throw new Error("Invalid login response from server.");
      }

      const storage = rememberMe ? localStorage : sessionStorage;

      // Clear previous authentication data
      localStorage.removeItem("inalgo_token");
      sessionStorage.removeItem("inalgo_token");

      localStorage.removeItem("user");
      sessionStorage.removeItem("user");

      // Store authentication data
      storage.setItem("inalgo_token", data.token);
      storage.setItem("user", JSON.stringify(data.user));

      setStatusMessage({
        type: "success",
        text: "Login successful! Redirecting...",
      });

      navigate("/");

    } catch (error) {
      console.error("Login Error:", error);

      setStatusMessage({
        type: "error",
        text: error.message || "Login failed",
      });

    } finally {
      setIsLoading(false);
    }
  };
    // Google Login
  const handleGoogleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setIsLoading(true);

      setStatusMessage({
        type: "",
        text: "",
      });

      try {
        const userInfo = await fetch(
          "https://www.googleapis.com/oauth2/v3/userinfo",
          {
            headers: {
              Authorization: `Bearer ${tokenResponse.access_token}`,
            },
          }
        );

        if (!userInfo.ok) {
          throw new Error(
            "Unable to retrieve Google account information."
          );
        }

        const userData = await userInfo.json();

        localStorage.setItem(
          "user",
          JSON.stringify({
            name: userData.name,
            email: userData.email,
            picture: userData.picture,
            googleId: userData.sub,
          })
        );

        setStatusMessage({
          type: "success",
          text: `Welcome back, ${userData.name}! Redirecting...`,
        });

        window.setTimeout(() => {
          setIsLoading(false);
          navigate("/");
        }, 800);

      } catch (error) {
        console.error("Google Login Error:", error);

        setIsLoading(false);

        setStatusMessage({
          type: "error",
          text:
            error.message ||
            "Unable to complete Google sign-in. Please try again.",
        });
      }
    },

    onError: () => {
      setIsLoading(false);

      setStatusMessage({
        type: "error",
        text:
          "Google sign-in was cancelled or failed. Please try again.",
      });
    },
  });

  return (
    <>
      <SEO
        title="Sign In | Inalgo Technologies"
        description="Sign in to your Inalgo Technologies client portal to manage projects, track milestones, and collaborate with our engineering team."
        canonicalUrl="https://inalgotech.vercel.app/signin"
        openGraph={{
          url: "https://inalgotech.vercel.app/signin",
          title: "Sign In | Inalgo Technologies",
          description:
            "Access your Inalgo Technologies workspace using your email or Google account.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/signin",
          title: "Sign In | Inalgo Technologies",
          description:
            "Access your Inalgo Technologies workspace using your email or Google account.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="signin-page">
        <div className="signin-radial-orange" aria-hidden="true" />
        <div className="signin-radial-purple" aria-hidden="true" />
        <div className="signin-grid-bg" aria-hidden="true" />

        <div className="signin-shell">

          {/* Left Side */}
          <aside className="signin-showcase">

            <span className="signin-pill">
              <span className="signin-dot" aria-hidden="true" />
              <span>INALGO CLIENT &amp; PRODUCT PORTAL</span>
            </span>

            <h1>
              Welcome back to{" "}
              <span className="text-orange">
                Inalgo Technologies.
              </span>
            </h1>

            <p className="signin-showcase-lead">
              Sign in to review live project milestones, manage your CRM
              &amp; software deployments, and collaborate directly with
              our builders.
            </p>

            <div className="signin-highlights">

              <div className="signin-highlight-item">
                <span className="hi-code">01</span>
                <div>
                  <strong>Live Project Tracking</strong>
                  <p>
                    Monitor weekly sprint progress, staging links,
                    and deliverables.
                  </p>
                </div>
              </div>

              <div className="signin-highlight-item">
                <span className="hi-code">02</span>
                <div>
                  <strong>Unified Product Access</strong>
                  <p>
                    Manage your websites, CRM pipelines,
                    and AI integrations.
                  </p>
                </div>
              </div>

              <div className="signin-highlight-item">
                <span className="hi-code">03</span>
                <div>
                  <strong>Direct Engineering Support</strong>
                  <p>
                    Raise change requests and get rapid assistance anytime.
                  </p>
                </div>
              </div>

            </div>
          </aside>
                    {/* Right Side - Sign In Form */}
          <section
            className="signin-card-wrapper"
            aria-label="Sign in form"
          >
            <form
              className="signin-glass-card"
              onSubmit={handleSubmit}
            >

              <div className="signin-card-header">
                <h2>Sign In</h2>
                <p>
                  Enter your credentials or continue with Google
                </p>
              </div>

              {/* Google Login */}
              <button
                type="button"
                className="google-signin-btn"
                onClick={() => handleGoogleLogin()}
                disabled={isLoading}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.77 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.91 6.16-4.91Z"
                  />
                  <path
                    fill="#4285F4"
                    d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z"
                  />
                </svg>

                <span>Continue with Google</span>
              </button>

              <div className="signin-divider">
                <span className="signin-divider-line" />
                <span className="signin-divider-text">
                  or sign in with email
                </span>
                <span className="signin-divider-line" />
              </div>

              {/* Status Message */}
              {statusMessage.text && (
                <div
                  className={`signin-alert ${statusMessage.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {statusMessage.text}
                </div>
              )}

              {/* Email */}
              <div className="signin-field">
                <label htmlFor="signin-email">
                  Email Address
                </label>

                <div className="signin-input-wrapper">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>

                  <input
                    id="signin-email"
                    type="email"
                    name="email"
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="signin-field">
                <label htmlFor="signin-password">
                  Password
                </label>

                <div className="signin-input-wrapper">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>

                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    disabled={isLoading}
                  />

                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() =>
                      setShowPassword((prev) => !prev)
                    }
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    disabled={isLoading}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="signin-footer-options">

                <label
                  className="signin-remember-me"
                  htmlFor="remember-checkbox"
                >
                  <input
                    id="remember-checkbox"
                    className="signin-checkbox"
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                    disabled={isLoading}
                  />

                  <span>Remember me</span>
                </label>

                <Link
                  className="signin-forgot-link"
                  to="/forgot-password"
                >
                  Forgot password?
                </Link>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="signin-submit-btn"
                disabled={isLoading}
              >
                {isLoading
                  ? "Signing in..."
                  : "Sign In →"}
              </button>

              {/* Sign Up */}
              <p className="signin-signup-text">
                Don&apos;t have an account?{" "}
                <Link
                  className="signin-signup-link"
                  to="/signup"
                >
                  Create an account
                </Link>
              </p>

            </form>
          </section>

        </div>
      </main>
    </>
  );
}

export default SignIn;