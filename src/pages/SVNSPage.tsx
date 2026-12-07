import { useNavigate } from "react-router-dom";

import { getTournamentVisual } from "../data/tournamentVisuals";
import {
  LAST_UPDATED,
  SEASON_LABEL,
  menStandings,
  womenStandings,
  svnsCalendar,
} from "../data/svns/season2026_27";
import type { StandingRow } from "../data/svns/season2026_27";

import styles from "./SVNSPage.module.css";
import { svnsFlags } from "../data/flags/svnsFlags";

function Flag({ team }: { team: string }) {
  const src = svnsFlags[team];
  if (!src) return null;
  return <img src={src} alt="" className={styles.flag} />;
}

function StandingsTable({ rows }: { rows: StandingRow[] }) {
  return (
    <div className={styles.standingsPreview}>
      {rows.map((row) => (
        <div key={row.team} className={styles.previewRow}>
          <span className={styles.rank}>{row.rank}</span>
          <div className={styles.teamCell}>
            <Flag team={row.team} />
            <span>{row.team}</span>
          </div>
          <span className={styles.points}>{row.points} pts</span>
        </div>
      ))}
    </div>
  );
}

function Placings({ label, teams }: { label: string; teams: string[] }) {
  return (
    <p className={styles.placings}>
      <strong>{label}:</strong>{" "}
      {teams.map((t, i) => `${i + 1}. ${t}`).join(" · ")}
    </p>
  );
}

export default function SVNSPage() {
  const navigate = useNavigate();
  const visual = getTournamentVisual("svns");

  const played = svnsCalendar.filter((e) => e.men || e.women);
  const next = svnsCalendar.find((e) => !e.men && !e.women);

  return (
    <main className={styles.page}>
      <header
        className={styles.hero}
        style={{
          backgroundImage: `url(${
            visual.heroImageMen || visual.heroImageWomen
          })`,
        }}
      >
        <div className={styles.heroOverlay} />
      </header>

      <div className={styles.titleBlock}>
        <h1 className={styles.mainTitle}>HSBC SVNS {SEASON_LABEL}</h1>
        <p className={styles.heroSubtitle}>
          Men&apos;s and women&apos;s Sevens — six series stops, then a
          three-event World Championship
        </p>
      </div>

      {next && (
        <div className={styles.liveBanner}>
          Next up: {next.city} · {next.dates} · {next.stadium}
        </div>
      )}

      {/* LATEST RESULTS */}
      <section className={styles.section}>
        <h2>Results so far</h2>

        <div className={styles.standingsGrid}>
          {played.map((e) => (
            <div key={e.slug} className={styles.standingsPreview}>
              <h3 className={styles.subHeader}>
                🏆 {e.city} · {e.dates}
              </h3>

              {e.men && (
                <div className={styles.previewRow}>
                  <span className={styles.rank}>M</span>
                  <div className={styles.teamCell}>
                    <Flag team={e.men.winner} />
                    <span>
                      <strong>{e.men.winner}</strong> beat {e.men.runnerUp}
                    </span>
                  </div>
                  <span className={styles.points}>{e.men.score}</span>
                </div>
              )}

              {e.women && (
                <div className={styles.previewRow}>
                  <span className={styles.rank}>W</span>
                  <div className={styles.teamCell}>
                    <Flag team={e.women.winner} />
                    <span>
                      <strong>{e.women.winner}</strong> beat{" "}
                      {e.women.runnerUp}
                    </span>
                  </div>
                  <span className={styles.points}>{e.women.score}</span>
                </div>
              )}

              {e.men && <Placings label="Men" teams={e.men.placings} />}
              {e.women && <Placings label="Women" teams={e.women.placings} />}
            </div>
          ))}
        </div>
      </section>

      {/* STANDINGS */}
      <section className={styles.section}>
        <h2>Series standings</h2>

        <div className={styles.standingsGrid}>
          <div>
            <h3 className={styles.subHeader}>Men — after Cape Town</h3>
            <StandingsTable rows={menStandings} />
          </div>

          <div>
            <h3 className={styles.subHeader}>Women — after Cape Town</h3>
            <StandingsTable rows={womenStandings} />
          </div>
        </div>
        <p className={styles.subtitle}>
          Official HSBC SVNS standings (svns.com). Teams level on points are
          separated by the series tie-breakers.
        </p>
      </section>

      {/* CALENDAR */}
      <section className={styles.section}>
        <h2>{SEASON_LABEL} calendar</h2>

        <div className={styles.standingsPreview}>
          {svnsCalendar.map((e) => (
            <div key={e.slug} className={styles.previewRow}>
              <div className={styles.teamCell}>
                <span>
                  <strong>{e.city}</strong>
                  {e.stage === "World Championship" && (
                    <span className={styles.wcTag}>World Championship</span>
                  )}
                  <br />
                  <small>
                    {e.stadium}
                    {e.note ? ` · ${e.note}` : ""}
                  </small>
                </span>
              </div>
              <span className={styles.points}>
                {e.men || e.women ? "✓ " : ""}
                {e.dates}
              </span>
            </div>
          ))}
        </div>
        <p className={styles.subtitle}>
          Last updated {LAST_UPDATED}. Dates and venues from World Rugby and
          may change.
        </p>
      </section>

      {/* ARCHIVE */}
      <section className={styles.section}>
        <h2>Last season: 2025/26 World Championship finale</h2>
        <p className={styles.subtitle}>
          South Africa (men) and Australia (women) were crowned 2025/26 World
          Champions. Relive the Bordeaux finale:
        </p>
        <div className={styles.navButtons}>
          <button
            className={styles.primaryButton}
            onClick={() => navigate("/svns/matches")}
          >
            Matches
          </button>
          <button
            className={styles.secondaryButton}
            onClick={() => navigate("/svns/pools")}
          >
            Pools
          </button>
          <button
            className={styles.secondaryButton}
            onClick={() => navigate("/svns/knockouts")}
          >
            Knockouts
          </button>
        </div>
      </section>
    </main>
  );
}
