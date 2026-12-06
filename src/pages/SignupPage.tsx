import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./SignupPage.module.css";
import { registerUser } from "../services/auth";
import { PRODUCT_NAME, PRICE, PRICE_NOTE } from "../config/product";

/**
 * SIGNUP PAGE — POLISH PASS
 * Single Rugby Anthem Zone signup page for the one-tier paid model.
 */


export default function SignupPage() {
  const navigate = useNavigate();

  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isValidEmail = (value: string) => /\S+@\S+\.\S+/.test(value);

  const handleSignup = async () => {
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email.");
      return;
    }

    if (password.length < 8) {
      setError("Please use a password of at least 8 characters.");
      return;
    }

    if (!acceptedTerms) {
      setError("Please accept the terms to continue.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const result = await registerUser(email, password);

      // Existing paid members go straight in; everyone else to Paddle.
      navigate(result.hasAccess ? "/home" : "/checkout");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Signup failed";

      if (message.toLowerCase().includes("exists")) {
        setError(
          "This email is already registered. Please log in to continue."
        );
      } else {
        setError(message || "Signup failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={styles.page}>
      <div className={styles.backgroundGlowTop} />
      <div className={styles.backgroundGlowBottom} />

      <div className={styles.contentWrap}>
        <section className={styles.heroFrame}>
          <div className={styles.heroInner}>
            <div className={styles.heroImagePanel}>
              <div className={styles.heroImage} />
              <div className={styles.heroImageOverlay} />

              <div className={styles.heroText}>
                <span className={styles.kicker}>
                  RAZ ACCESS • ACCOUNT SETUP • SEVENS RUGBY
                </span>

                <h1>{PRODUCT_NAME}</h1>

                <p className={styles.subtitle}>
                  Create your account, then pay once on Paddle&apos;s secure
                  checkout to unlock every Sevens tournament and the
                  Sevens nations&apos; anthems.
                </p>
              </div>
            </div>

            <div className={styles.formCardWrap}>
              <section className={styles.formCard}>
                <div className={styles.formHeader}>
                  <span className={styles.formEyebrow}>
                    Once-Off Access
                  </span>

                  <h2>Create Your Account</h2>

                  <p className={styles.formIntro}>
                    Two quick steps: create your account, then pay securely.
                  </p>
                </div>

                <div className={styles.unlockBlock}>
                  <h3>What You’re Unlocking</h3>

                  <ul className={styles.unlockList}>
                    <li>Men&apos;s and women&apos;s Sevens tournaments</li>
                    <li>Matches, pools and knockouts for every event</li>
                    <li>Anthems of the Sevens nations, word for word</li>
                    <li>One Rugby Anthem Zone account across every RAZ app</li>
                  </ul>
                </div>

                <div className={styles.formFields}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>Email</label>

                    <input
                      type="email"
                      className={styles.input}
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value.toLowerCase());
                        setError("");
                      }}
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className={styles.fieldGroup}>
                    <label className={styles.label}>Password</label>

                    <div className={styles.passwordWrap}>
                      <input
                        type={showPassword ? "text" : "password"}
                        className={`${styles.input} ${styles.passwordInput}`}
                        value={password}
                        onChange={(e) => {
                          setPassword(e.target.value);
                          setError("");
                        }}
                        placeholder="Enter password"
                      />

                      <button
                        type="button"
                        className={styles.passwordToggle}
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                          showPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showPassword ? "Hide" : "Show"}
                      </button>
                    </div>
                  </div>

                  <label style={{ display: "flex", gap: 10, alignItems: "flex-start", fontSize: "0.95rem", lineHeight: 1.4 }}>
                    <input
                      type="checkbox"
                      checked={acceptedTerms}
                      onChange={(e) => {
                        setAcceptedTerms(e.target.checked);
                        setError("");
                      }}
                      style={{ marginTop: 3 }}
                    />
                    <span>
                      I accept the <Link to="/terms" target="_blank">terms</Link>,{" "}
                      <Link to="/privacy" target="_blank">privacy policy</Link> and{" "}
                      <Link to="/refunds" target="_blank">refund policy</Link>.
                    </span>
                  </label>

                  {error && <p className={styles.error}>{error}</p>}
                </div>

                <div className={styles.pricingBox}>
                  <p className={styles.price}>{PRODUCT_NAME} — {PRICE}</p>

                  <p className={styles.psychology}>
                    {PRICE_NOTE}. You&apos;ll pay securely with Paddle on the
                    next screen.
                  </p>
                </div>

                <div className={styles.actions}>
                  <button
                    className={styles.primaryButton}
                    onClick={handleSignup}
                    disabled={loading}
                  >
                    {loading ? "Creating account..." : "Continue to secure payment"}
                  </button>
                </div>
              </section>
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}