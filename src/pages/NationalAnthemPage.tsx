import { useParams, useNavigate, Link } from "react-router-dom";
import { PRODUCT_NAME, PRICE, PRICE_NOTE, FREE_ANTHEMS, SEVENS_ANTHEMS, hasPaidAccess, isFreeAnthem } from "../config/product";
import { useState } from "react";
import { anthemNations } from "../data/anthemNations";
import styles from "./NationalAnthemPage.module.css";
import AnthemPlayer from "../components/AnthemPlayer/AnthemPlayer";

import PageWrapper from "../components/layout/PageWrapper";
import razLight from "../assets/images/raz/razlight2.png";

export default function NationalAnthemPage() {
  const { nationId } = useParams<{ nationId: string }>();
  const navigate = useNavigate();

  const nation = anthemNations.find(
    (n) => n.id === nationId && SEVENS_ANTHEMS.includes(n.id)
  );

  const [expanded, setExpanded] = useState(false);

  function trackAnthemPlay() {
    const current =
      Number(localStorage.getItem("raz_anthems_played")) || 0;

    localStorage.setItem(
      "raz_anthems_played",
      String(current + 1)
    );
  }

  if (!nation) {
    return (
      <PageWrapper imageUrl={razLight}>
        <main className={styles.page}>
          <h2>Anthem not found</h2>
        </main>
      </PageWrapper>
    );
  }

  // Free taster: only the FREE_ANTHEMS are open without paid access.
  if (!isFreeAnthem(nation.id) && !hasPaidAccess()) {
    const freeNations = anthemNations.filter((n) => FREE_ANTHEMS.includes(n.id));
    return (
      <PageWrapper imageUrl={razLight}>
        <main className={styles.page}>
          <section style={{ maxWidth: 640, margin: "40px auto", textAlign: "center", padding: "0 16px" }}>
            <img
              src={`https://flagcdn.com/w160/${nation.code}.png`}
              alt={`${nation.name} flag`}
              style={{ width: 96, borderRadius: 8, margin: "0 auto 14px", display: "block" }}
            />
            <h1 style={{ margin: "0 0 6px" }}>{nation.name}</h1>
            <p style={{ margin: "0 0 18px", opacity: 0.85 }}>{nation.anthem.title}</p>
            <p style={{ fontSize: "1.1rem", margin: "0 0 18px" }}>
              🔒 This anthem — audio, full lyrics and translation — is part of{" "}
              <strong>{PRODUCT_NAME}</strong>.
            </p>
            <p style={{ fontSize: "2rem", fontWeight: 900, margin: "0 0 4px" }}>{PRICE}</p>
            <p style={{ margin: "0 0 20px", opacity: 0.8 }}>{PRICE_NOTE}</p>
            <Link
              to="/signup"
              style={{ display: "inline-block", background: "#f0be28", color: "#071528", fontWeight: 800, padding: "14px 26px", borderRadius: 999, textDecoration: "none" }}
            >
              Unlock every anthem
            </Link>
            <p style={{ marginTop: 28, opacity: 0.85 }}>Free to try now:</p>
            <p style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              {freeNations.map((n) => (
                <Link key={n.id} to={`/anthems/${n.id}`} style={{ fontWeight: 700 }}>
                  {n.name} →
                </Link>
              ))}
            </p>
          </section>
        </main>
      </PageWrapper>
    );
  }

  const accentColor = nation.colors[0];
  const haka = nation.anthem.haka;

  const hasLyrics =
    nation.anthem.lyrics.original.trim() !== "" ||
    nation.anthem.lyrics.english.trim() !== "";

  const renderLyrics = (text: string) => {
    return text.split("\n").map((line, i) => {
      const trimmed = line.trim();

      if (!trimmed) return <div key={i} className={styles.spacer} />;

      if (trimmed.startsWith("---") && trimmed.endsWith("---")) {
        return (
          <div key={i} className={styles.sectionDivider}>
            {trimmed.replace(/---/g, "").trim()}
          </div>
        );
      }

      return (
        <span key={i} className={styles.line}>
          {line}
        </span>
      );
    });
  };

  const displayedOriginal = expanded
    ? nation.anthem.lyrics.original
    : nation.anthem.lyrics.original
        .split("\n")
        .slice(0, 12)
        .join("\n");

  const displayedEnglish = expanded
    ? nation.anthem.lyrics.english
    : nation.anthem.lyrics.english
        .split("\n")
        .slice(0, 8)
        .join("\n");

  return (
    <PageWrapper imageUrl={razLight}>
      <main className={styles.page}>
        <header className={styles.header}>
          <div className={styles.titleRow}>
            <span
              className={styles.titleText}
              style={{ color: accentColor }}
            >
              {nation.name}
            </span>

            <img
              src={`https://flagcdn.com/w160/${nation.code}.png`}
              alt={`${nation.name} flag`}
              className={styles.flag}
            />

            <span className={styles.titleTextSecondary}>
              {nation.anthem.title}
            </span>
          </div>
        </header>

        <div className={styles.backWrapper}>
          <button
            className={styles.backButton}
            onClick={() => {
              const isFreemium =
                window.location.pathname.startsWith("/free");

              if (isFreemium) {
                navigate("/free/anthems");
              } else {
                navigate("/anthems");
              }
            }}
          >
            ← Back to All Anthems
          </button>
        </div>

        <section className={styles.mainGrid}>
          <aside className={styles.leftColumn}>
            <div
              className={styles.identityBlock}
              style={{ borderColor: accentColor }}
            >
              <h3>🏉 National Identity</h3>
              <p>
                <strong>{nation.name}</strong>
              </p>
              <p>{nation.anthem.title}</p>
            </div>

            <div className={styles.audioCard}>
              <AnthemPlayer
                src={
                  nation.anthem.audioUrl ||
                  "/audio/neutral-anthem-test.mp3"
                }
                accentColor={accentColor}
                onPlay={trackAnthemPlay}
              />
            </div>
          </aside>

          <article className={styles.rightColumn}>
            {hasLyrics ? (
              <section
                className={styles.contentSection}
                style={{ borderColor: accentColor }}
              >
                <div className={styles.sectionHeader}>
                  📜 Lyrics
                </div>

                <div className={styles.lyricsBlock}>
                  {renderLyrics(displayedOriginal)}
                </div>

                {nation.anthem.lyrics.english && (
                  <div className={styles.lyricsBlockSecondary}>
                    {renderLyrics(displayedEnglish)}
                  </div>
                )}

                <button
                  className={styles.expandButton}
                  onClick={() => setExpanded(!expanded)}
                >
                  {expanded
                    ? "Collapse Lyrics"
                    : "Expand Full Lyrics"}
                </button>
              </section>
            ) : (
              <section
                className={styles.contentSection}
                style={{ borderColor: accentColor }}
              >
                <div className={styles.sectionHeader}>
                  📜 Lyrics
                </div>

                <div className={styles.textBlock}>
                  <p>
                    This is an instrumental national anthem
                    and has no official lyrics.
                  </p>
                </div>
              </section>
            )}

            <section
              className={styles.contentSection}
              style={{ borderColor: accentColor }}
            >
              <div className={styles.sectionHeader}>
                📖 History & Rugby Context
              </div>

              <div className={styles.textBlock}>
                {nation.anthem.history
                  .split("\n")
                  .map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
              </div>
            </section>

            <section
              className={styles.contentSection}
              style={{ borderColor: accentColor }}
            >
              <div className={styles.sectionHeader}>
                💡 Key Facts
              </div>

              <ul className={styles.factsList}>
                {nation.anthem.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </section>

            {haka && (
              <section
                className={styles.hakaSection}
                style={{ borderColor: accentColor }}
              >
                <div className={styles.sectionHeader}>
                  🖤 Haka
                </div>

                <div className={styles.hakaBlock}>
                  <h4>{haka.kaMate.title}</h4>
                  <p>{haka.kaMate.description}</p>

                  <div className={styles.lyricsBlock}>
                    {renderLyrics(haka.kaMate.original)}
                  </div>

                  <p className={styles.translation}>
                    {haka.kaMate.english}
                  </p>
                </div>
              </section>
            )}
          </article>
        </section>
      </main>
    </PageWrapper>
  );
}