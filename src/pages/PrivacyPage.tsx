import { Link } from "react-router-dom";
import styles from "./LegalPage.module.css";

export default function PrivacyPage() {
  return (
    <article className={styles.page}>
      <h1>Privacy policy</h1>
      <p className={styles.updated}>Last updated: December 2026</p>

      <p>
        This policy explains what Rugby Anthem Zone (&quot;RAZ&quot;) collects
        when you use RAZ 7evens (raz7evens.co.za), why, and your choices. One RAZ account works across all RAZ apps.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Account details:</strong> your email address and a password, which is stored only in scrambled (hashed) form.</li>
        <li><strong>Purchase status:</strong> whether your account has paid access. We do not see or store your card details.</li>
        <li><strong>Messages you send us</strong> through the contact form, including the email address you give.</li>
        <li><strong>Settings on your device:</strong> your login session and preferences (for example favourite teams) are kept in your browser&apos;s local storage.</li>
      </ul>

      <h2>Who processes data for us</h2>
      <ul>
        <li><strong>Paddle</strong> sells RAZ on our behalf as merchant of record and processes your payment, billing details and receipts under its own privacy policy.</li>
        <li><strong>EmailJS</strong> delivers contact-form messages to us.</li>
        <li><strong>Hosting providers</strong> (Vercel and Render) run the website and the account database.</li>
      </ul>

      <h2>Why we use it</h2>
      <p>
        To create and secure your account, unlock what you paid for, answer
        your messages and keep the site running. We do not sell your personal
        information.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete your account details at any
        time through the <Link to="/contact">contact page</Link>. Deleting your
        account removes your access.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Use the <Link to="/contact">contact page</Link>.
      </p>
    </article>
  );
}
