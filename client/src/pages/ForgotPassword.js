import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import SEO from "../components/SEO";
import "./ForgotPassword.css";

function ForgotPassword() {
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^\S+@\S+\.\S+$/.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    timerRef.current = window.setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
    }, 900);
  };

  const handleResend = () => {
    setIsSubmitted(false);
    setErrorMessage("");
  };

  return (
    <>
      <SEO
        title="Reset Password | Inalgo Technologies"
        description="Forgot your Inalgo Technologies password? Enter your registered email address to receive a secure password reset link."
        canonicalUrl="https://inalgotech.vercel.app/forgot-password"
        openGraph={{
          url: "https://inalgotech.vercel.app/forgot-password",
          title: "Reset Password | Inalgo Technologies",
          description:
            "Request a secure password reset link for your Inalgo Technologies account.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
        twitter={{
          url: "https://inalgotech.vercel.app/forgot-password",
          title: "Reset Password | Inalgo Technologies",
          description:
            "Request a secure password reset link for your Inalgo Technologies account.",
          image: "https://inalgotech.vercel.app/logo.png",
        }}
      />

      <main className="forgot-password-page">
        <div className="fp-radial-orange" aria-hidden="true" />
        <div className="fp-radial-purple" aria-hidden="true" />
        <div className="fp-grid-bg" aria-hidden="true" />

        <div className="fp-container">
          <div className="forgot-password-card">
            {!isSubmitted ? (
              <>
                <span className="fp-pill">
                  <span className="fp-dot" aria-hidden="true" />
                  <span>ACCOUNT RECOVERY</span>
                </span>

                <div className="forgot-icon" aria-hidden="true">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    <circle cx="12" cy="16" r="1" />
                  </svg>
                </div>

                <h1 className="forgot-title">
                  Forgot <span className="text-orange">Password?</span>
                </h1>
                <p className="forgot-subtitle">
                  Enter your registered email address and we&apos;ll send you a
                  secure link to reset your password.
                </p>

                {errorMessage && (
                  <div className="fp-alert error" role="alert">
                    {errorMessage}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="fp-form">
                  <div className="fp-form-group">
                    <label htmlFor="fp-email" className="fp-form-label">
                      Email Address
                    </label>
                    <div className="fp-input-wrapper">
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="fp-input-icon"
                        aria-hidden="true"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                      <input
                        id="fp-email"
                        type="email"
                        placeholder="you@company.com"
                        className="fp-form-input"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errorMessage) setErrorMessage("");
                        }}
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="fp-submit-btn"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <>
                        <span className="fp-spinner" />
                        <span>Sending Reset Link...</span>
                      </>
                    ) : (
                      <span>Send Reset Link →</span>
                    )}
                  </button>
                </form>

                <div className="fp-footer-links">
                  <Link to="/signin" className="fp-back-link">
                    <span aria-hidden="true">←</span>
                    <span>Back to Sign In</span>
                  </Link>

                  <p className="fp-signup-text">
                    Don&apos;t have an account?{" "}
                    <Link to="/signup" className="fp-signup-link">
                      Create an account
                    </Link>
                  </p>
                </div>
              </>
            ) : (
              <div className="fp-success-container">
                <div className="fp-success-icon" aria-hidden="true">
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21.801 10A10 10 0 1 1 17 3.335" />
                    <path d="m9 11 3 3L22 4" />
                  </svg>
                </div>

                <h2 className="fp-success-title">Check Your Inbox</h2>
                <p className="fp-success-subtitle">
                  We&apos;ve sent a password reset link to{" "}
                  <strong>{email}</strong>
                </p>

                <div className="fp-success-info">
                  Click the link in your email to set a new password. If you
                  don&apos;t see it within a couple of minutes, check your spam
                  or promotions folder.
                </div>

                <button
                  type="button"
                  className="fp-submit-btn"
                  onClick={() => navigate("/signin")}
                >
                  <span>Back to Sign In →</span>
                </button>

                <p className="fp-resend-text">
                  Didn&apos;t receive the email?{" "}
                  <button
                    type="button"
                    onClick={handleResend}
                    className="fp-resend-link"
                  >
                    Try another email / Resend
                  </button>
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default ForgotPassword;