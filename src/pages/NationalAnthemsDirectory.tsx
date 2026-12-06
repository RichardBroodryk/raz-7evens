import { useNavigate } from "react-router-dom";
import styles from "./NationalAnthemsDirectory.module.css";
import { anthemNations } from "../data/anthemNations";
import { Link } from "react-router-dom";
import { PRODUCT_NAME, PRICE, FREE_ANTHEMS, SEVENS_ANTHEMS, hasPaidAccess, isFreeAnthem } from "../config/product";

import PageWrapper from "../components/layout/PageWrapper";
import razLight from "../assets/images/raz/razlight2.png";

/* Helper: pick first usable accent colour */
function getAccentColor(colors: string[]) {
  return (
    colors.find(
      (c) => !["#ffffff", "#fff"].includes(c.toLowerCase())
    ) || colors[0]
  );
}

export default function NationalAnthemsDirectory() {
  const navigate = useNavigate();
  const paid = hasPaidAccess();
  const nations = anthemNations.filter((n) => SEVENS_ANTHEMS.includes(n.id));
  const freeNames = anthemNations
    .filter((n) => FREE_ANTHEMS.includes(n.id))
    .map((n) => n.name);

  return (
  <PageWrapper imageUrl={razLight}>
    <main className={styles.page}>
      {/* PAGE HERO — ANTHEMS (LOCKED IMAGE) */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>National Anthems</h1>
          <p>The anthems of the Sevens nations — sung before every tournament.</p>
        </div>
      </section>

      <header className={styles.header}>
        <p>
          Explore the pride, ritual, and heritage of the Sevens nations
          through their national anthems.
        </p>
        {!paid && (
          <p style={{ marginTop: 10 }}>
            {freeNames.slice(0, -1).join(", ")} and {freeNames[freeNames.length - 1]} are free.{" "}
            <Link to="/signup" style={{ fontWeight: 800 }}>
              Unlock all anthems with {PRODUCT_NAME} — {PRICE} once-off
            </Link>
          </p>
        )}
      </header>

      <section className={styles.grid}>
        {nations.map((nation) => {
          const accentColor = getAccentColor(nation.colors);

          return (
            <button
              key={nation.id}
              className={styles.card}
              onClick={() => navigate(nation.id)}
              style={{
                background: `linear-gradient(
                  135deg,
                  ${accentColor}22,
                  ${accentColor}11
                )`,
              }}
            >
              {/* Accent strip */}
              <span
                className={styles.accent}
                style={{ backgroundColor: accentColor }}
              />

              {/* Flag */}
              <img
                src={`https://flagcdn.com/w160/${nation.code}.png`}
                alt={`${nation.name} flag`}
                className={styles.flag}
              />

              {/* Text */}
              <div className={styles.info}>
                <h3>{nation.name}</h3>
                <p>{nation.anthem.title}</p>
                {!paid && (
                  <p style={{ fontWeight: 800, marginTop: 4 }}>
                    {isFreeAnthem(nation.id) ? "▶ Free" : "🔒 Members"}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </section>
     </main>
  </PageWrapper>
  );
}
