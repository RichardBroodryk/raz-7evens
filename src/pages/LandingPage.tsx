import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import styles from "./LandingPage.module.css";
import razLogo from "../assets/images/raz/raz-7evens-logo.webp";
import PublicFooter from "../components/PublicFooter";
import { anthemNations } from "../data/anthemNations";
import {
  PRODUCT_NAME,
  PRODUCT_TAGLINE,
  PRICE,
  PRICE_NOTE,
  FREE_ANTHEMS,
  TRAZ_URL,
  hasPaidAccess,
} from "../config/product";

const FEATURES = [
  {
    title: "Every Sevens tournament",
    text: "The SVNS circuit event by event — men's and women's draws in one place.",
  },
  {
    title: "Pools, matches & knockouts",
    text: "Pool standings, the match schedule and the knockout bracket for each tournament.",
  },
  {
    title: "Sevens nations' anthems",
    text: "Audio, original lyrics and English translations — from South Africa to Fiji.",
  },
  {
    title: "Fast, focused, Sevens-only",
    text: "No fifteens clutter — just the fastest format in rugby, built for Sevens fans.",
  },
];

const FAQ = [
  {
    q: "Is it a subscription?",
    a: `No. ${PRODUCT_NAME} is a once-off payment of ${PRICE}. There is no subscription and nothing renews.`,
  },
  {
    q: "Can I try it first?",
    a: "Yes — the South Africa, New Zealand and Fiji anthems are free to open, no account needed.",
  },
  {
    q: "How do I pay?",
    a: "Create an account, tick the terms, and you go straight to Paddle's secure checkout. Card details never touch our servers.",
  },
  {
    q: "Do I need a separate account?",
    a: "One RAZ account works across all RAZ apps. Each app is bought separately.",
  },
];

export default function LandingPage() {
  const navigate = useNavigate();

  // Paid members skip the sales page.
  useEffect(() => {
    if (hasPaidAccess()) navigate("/home", { replace: true });
  }, [navigate]);

  const freeNations = anthemNations.filter((n) => FREE_ANTHEMS.includes(n.id));

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <span className={styles.brand}>Rugby Anthem Zone</span>
        <Link to="/login" className={styles.login}>Log in</Link>
      </header>

      <section className={styles.hero}>
        <img src={razLogo} alt="Rugby Anthem Zone" className={styles.logo} />
        <span className={styles.kicker}>{PRODUCT_TAGLINE}</span>
        <h1>{PRODUCT_NAME}</h1>
        <p className={styles.lead}>
          Every Sevens tournament, pool, match and knockout — men&apos;s and
          women&apos;s — plus the anthems of the Sevens nations.
        </p>

        <div className={styles.priceBox}>
          <span className={styles.price}>{PRICE}</span>
          <span className={styles.priceNote}>{PRICE_NOTE}</span>
        </div>

        <div className={styles.ctas}>
          <Link to="/signup" className={styles.primary}>Get {PRODUCT_NAME}</Link>
          <Link to="/anthems" className={styles.secondary}>Try the free anthems</Link>
        </div>
        <p className={styles.secure}>🔒 Secure checkout by Paddle</p>
      </section>

      <section className={styles.section}>
        <h2>Try before you buy</h2>
        <p className={styles.sectionIntro}>These anthems are free — no account needed.</p>
        <div className={styles.freeGrid}>
          {freeNations.map((n) => (
            <Link key={n.id} to={`/anthems/${n.id}`} className={styles.freeCard}>
              <img src={`https://flagcdn.com/w160/${n.code}.png`} alt="" />
              <div>
                <strong>{n.name}</strong>
                <span>{n.anthem.title}</span>
              </div>
              <em>Free</em>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2>What you get</h2>
        <div className={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.feature}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.ctas} style={{ marginTop: 28 }}>
          <Link to="/signup" className={styles.primary}>Get it for {PRICE}</Link>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Questions</h2>
        <div className={styles.faq}>
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.trazBand}>
        <div>
          <strong>Travelling to a tournament?</strong>
          <span>Free Sevens city guides on our sister site T-RAZ — getting to every stadium, where to stay, time differences.</span>
        </div>
        <a href={`${TRAZ_URL}/sevens/`} className={styles.warm}>Sevens travel guides</a>
      </section>

      <PublicFooter />
    </div>
  );
}
