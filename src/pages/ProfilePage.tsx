import styles from "./ProfilePage.module.css";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import myRugbyHero from "../assets/images/raz/my-rugby-hero.png";
import { getStoredEmail, getStoredTier } from "../services/auth";

export default function ProfilePage() {
  const navigate = useNavigate();

  /* ================= USER ================= */

  const access = getStoredTier();
  const userEmail = getStoredEmail() || "No email";

  /* ================= STATS ================= */

  const [matchesFollowed, setMatchesFollowed] = useState(0);
  const [anthemsPlayed, setAnthemsPlayed] = useState(0);
  const [tournamentsFollowed, setTournamentsFollowed] = useState(0);

  useEffect(() => {
    setMatchesFollowed(
      Number(localStorage.getItem("raz_matches_followed")) || 0
    );

    setAnthemsPlayed(
      Number(localStorage.getItem("raz_anthems_played")) || 0
    );

    setTournamentsFollowed(
      Number(localStorage.getItem("raz_tournaments_followed")) || 0
    );
  }, []);

  /* ================= AVATAR ================= */

  const [avatar, setAvatar] = useState<string | null>(
    localStorage.getItem("raz_avatar")
  );

  function handleAvatarUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result as string;
      setAvatar(result);
      localStorage.setItem("raz_avatar", result);
    };

    reader.readAsDataURL(file);
  }

  return (
    <main className={styles.page}>
      {/* ================= HEADER ================= */}
      <section className={styles.header}>
        <div className={styles.avatarSection}>
          {avatar ? (
            <img
              src={avatar}
              alt="Profile avatar"
              className={styles.avatar}
            />
          ) : (
            <div className={styles.avatarPlaceholder}>👤</div>
          )}

          <label className={styles.uploadButton}>
            Upload Photo
            <input
              type="file"
              accept="image/*"
              onChange={handleAvatarUpload}
              hidden
            />
          </label>
        </div>

        <div className={styles.userInfo}>
          <h1 className={styles.name}>Your Profile</h1>

          <p className={styles.email}>{userEmail}</p>

          <span className={styles.memberBadge}>
            {access === "active" ? "RAZ 7EVENS" : "INACTIVE"}
          </span>
        </div>

        <div className={styles.headerActions}>
          <button onClick={() => navigate("/svns")}>
            Sevens Hub
          </button>

          <button onClick={() => navigate("/anthems")}>
            Anthems
          </button>
        </div>
      </section>

      {/* ================= MY RUGBY ================= */}
      <section className={styles.section}>
        <h2>My Rugby</h2>

        <div className={styles.grid}>
          <div className={styles.card}>
            <img
              src={myRugbyHero}
              alt="My Rugby"
              className={styles.cardHero}
            />

            <h3>Sevens Hub</h3>

            <p>Tournaments, pools, matches and knockouts.</p>

            <button onClick={() => navigate("/svns")}>
              Open Sevens Hub
            </button>
          </div>
        </div>
      </section>

      {/* ================= FAN STATS ================= */}
      <section className={styles.section}>
        <h2>Fan Stats</h2>

        <div className={styles.statsGrid}>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {matchesFollowed}
            </span>
            <span className={styles.statLabel}>
              Matches Followed
            </span>
          </div>

          <div className={styles.stat}>
            <span className={styles.statValue}>
              {anthemsPlayed}
            </span>
            <span className={styles.statLabel}>
              Anthems Played
            </span>
          </div>

          <div className={styles.stat}>
            <span className={styles.statValue}>
              {tournamentsFollowed}
            </span>
            <span className={styles.statLabel}>
              Tournaments Followed
            </span>
          </div>
        </div>

        {matchesFollowed === 0 &&
          anthemsPlayed === 0 &&
          tournamentsFollowed === 0 && (
            <p className={styles.emptyState}>
              Start exploring to build your fan stats.
            </p>
          )}
      </section>

      {/* ================= ACCOUNT SETTINGS ================= */}
      <section className={styles.section}>
        <h2>Account Settings</h2>

        <div className={styles.grid}>
          <div className={styles.card}>
            <h3>Membership</h3>

            <p>
              Manage your Rugby Anthem Zone subscription and account access.
            </p>

            <button
              onClick={() => navigate("/account/settings")}
            >
              Manage Subscription
            </button>
          </div>

          <div className={styles.card}>
            <h3>Account</h3>

            <p>Update your account information and profile settings.</p>

            <button
              onClick={() => navigate("/account/settings")}
            >
              Account Settings
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}