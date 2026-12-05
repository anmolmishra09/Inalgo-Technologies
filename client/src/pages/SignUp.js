import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import SEO from "../components/SEO";
import "./SignUp.css";

function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState({
    type: "",
    text: "",
  });

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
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
    // Email Signup - Backend Integration
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatusMessage({ type: "", text: "" });

    if (formData.password.length < 8) {
      setStatusMessage({
        type: "error",
        text: "Password must contain at least 8 characters.",
      });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setStatusMessage({
        type: "error",
        text: "Passwords do not match.",
      });
      return;
    }

    if (!agreedTerms) {
      setStatusMessage({
        type: "error",
        text: "Please accept the Terms & Privacy Policy.",
      });
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      localStorage.setItem("inalgo_token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      setStatusMessage({
        type: "success",
        text: "Account created successfully!",
      });

      navigate("/");

    } catch (error) {
      console.error("Signup Error:", error);

      setStatusMessage({
        type: "error",
        text: error.message || "Registration failed",
      });

    } finally {
      setIsLoading(false);
    }
  };
    // Google Signup
  const handleGoogleSignup = useGoogleLogin({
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
          text: `Welcome to Inalgo, ${userData.name}! Redirecting...`,
        });

        window.setTimeout(() => {
          setIsLoading(false);
          navigate("/");
        }, 800);

      } catch (error) {
        console.error("Google Signup Error:", error);

        setIsLoading(false);

        setStatusMessage({
          type: "error",
          text:
            error.message ||
            "Failed to complete Google sign-up. Please try again.",
        });
      }
    },

    onError: () => {
      setIsLoading(false);

      setStatusMessage({
        type: "error",
        text:
          "Google sign-up was cancelled or failed. Please try again.",
      });
    },
  });

  return (
    <>
      <SEO
        title="Create Account | Inalgo Technologies"
        description="Create your Inalgo Technologies account to get started. Sign up with your email or Google account to manage projects, request quotes, and access our digital platforms."
        canonicalUrl="https://inalgotech.vercel.app/signup"
        openGraph={{
          url: "https://inalgotech.vercel.app/signup",
          title: "Create Account | Inalgo Technologies",
          description:
            "Join Inalgo Technologies to manage your websites, software, CRM systems, and AI solutions.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/signup",
          title: "Create Account | Inalgo Technologies",
          description:
            "Join Inalgo Technologies to manage your websites, software, CRM systems, and AI solutions.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="signup-page">
        <div className="signup-radial-orange" aria-hidden="true" />
        <div className="signup-radial-purple" aria-hidden="true" />
        <div className="signup-grid-bg" aria-hidden="true" />

        <div className="signup-shell">

          {/* Left Side */}
          <aside className="signup-showcase">

            <span className="signup-pill">
              <span className="signup-dot" aria-hidden="true" />
              <span>START YOUR DIGITAL JOURNEY</span>
            </span>

            <h1>
              Build &amp; Scale With{" "}
              <span className="text-orange">
                Inalgo Technologies.
              </span>
            </h1>

            <p className="signup-showcase-lead">
              Create your free workspace account to submit project briefs,
              explore product demos, and collaborate with our engineering and
              growth team.
            </p>

            <div className="signup-highlights">

              <div className="signup-highlight-item">
                <span className="hi-code">01</span>
                <div>
                  <strong>Fast Proposal &amp; Roadmap</strong>
                  <p>
                    Get structured estimates for websites, apps, CRM, and SEO.
                  </p>
                </div>
              </div>

              <div className="signup-highlight-item">
                <span className="hi-code">02</span>
                <div>
                  <strong>Transparent Milestones</strong>
                  <p>
                    Track design previews, sprint demos, and deployment updates.
                  </p>
                </div>
              </div>

              <div className="signup-highlight-item">
                <span className="hi-code">03</span>
                <div>
                  <strong>AI &amp; Product Suite Access</strong>
                  <p>
                    Explore BhaiAI, MILOZA, and ready-made business tools.
                  </p>
                </div>
              </div>

            </div>
          </aside>
                    {/* Right Side - Signup Form */}
          <section
            className="signup-card-wrapper"
            aria-label="Sign up form"
          >
            <form
              className="signup-glass-card"
              onSubmit={handleSubmit}
            >

              <div className="signup-card-header">
                <h2>Create Account</h2>
                <p>Get started in under a minute</p>
              </div>

              {/* Google Signup */}
              <button
                type="button"
                className="google-signup-btn"
                onClick={() => handleGoogleSignup()}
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

              <div className="signup-divider">
                <span className="signup-divider-line" />
                <span className="signup-divider-text">
                  or sign up with email
                </span>
                <span className="signup-divider-line" />
              </div>

              {/* Status Message */}
              {statusMessage.text && (
                <div
                  className={`signup-alert ${statusMessage.type}`}
                  role="status"
                  aria-live="polite"
                >
                  {statusMessage.text}
                </div>
              )}

              {/* Full Name */}
              <div className="signup-field">
                <label htmlFor="signup-name">Full Name</label>

                <div className="signup-input-wrapper">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
                  </svg>

                  <input
                    id="signup-name"
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="signup-field">
                <label htmlFor="signup-email">Email Address</label>

                <div className="signup-input-wrapper">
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
                    id="signup-email"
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
              <div className="signup-field">
                <label htmlFor="signup-password">Password</label>

                <div className="signup-input-wrapper">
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
                    id="signup-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password (min 8 chars)"
                    autoComplete="new-password"
                    required
                    minLength={8}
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

              {/* Confirm Password */}
              <div className="signup-field">
                <label htmlFor="signup-confirm">
                  Confirm Password
                </label>

                <div className="signup-input-wrapper">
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
                    id="signup-confirm"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    disabled={isLoading}
                  />

                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    disabled={isLoading}
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Terms and Privacy */}
              <label
                className="signup-terms-row"
                htmlFor="signup-terms"
              >
                <input
                  id="signup-terms"
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) =>
                    setAgreedTerms(e.target.checked)
                  }
                  disabled={isLoading}
                />

                <span>
                  I agree to the{" "}
                  <Link to="/terms">Terms of Service</Link>
                  {" "}&amp;{" "}
                  <Link to="/privacy-policy">Privacy Policy</Link>
                </span>
              </label>

              {/* Submit */}
              <button
                type="submit"
                className="signup-submit-btn"
                disabled={isLoading}
              >
                {isLoading
                  ? "Creating Account..."
                  : "Create Account →"}
              </button>

              {/* Sign In */}
              <p className="signup-signin-text">
                Already have an account?{" "}
                <Link
                  className="signup-signin-link"
                  to="/signin"
                >
                  Sign in
                </Link>
              </p>

            </form>
          </section>

        </div>
      </main>
    </>
  );
}

export default SignUp;