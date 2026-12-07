import { Link } from "react-router-dom";
import { TRAZ_URL } from "../config/product";
import styles from "./PublicFooter.module.css";

export default function PublicFooter() {
  return (
    <footer className={styles.footer}>
      <nav className={styles.links} aria-label="Legal and help">
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/refunds">Refunds</Link>
        <Link to="/contact">Contact</Link>
        <a href={`${TRAZ_URL}/sevens/`}>Sevens travel guides</a>
      </nav>
      <p className={styles.small}>
        © {new Date().getFullYear()} Rugby Anthem Zone. Payments are processed
        securely by Paddle. Rugby Anthem Zone is independent and not affiliated
        with World Rugby or any union.
      </p>
    </footer>
  );
}
