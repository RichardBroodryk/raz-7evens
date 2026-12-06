import { Link } from "react-router-dom";
import styles from "./LegalPage.module.css";
import { PRODUCT_NAME, PRICE } from "../config/product";

export default function RefundPage() {
  return (
    <article className={styles.page}>
      <h1>Refund policy</h1>
      <p className={styles.updated}>Last updated: December 2026</p>

      <p>
        {PRODUCT_NAME} is a once-off purchase of {PRICE}. There is no
        subscription and nothing renews automatically.
      </p>

      <h2>14-day refunds</h2>
      <p>
        If {PRODUCT_NAME} isn&apos;t right for you, contact us within 14 days
        of your purchase and we will refund you in full. Refunds are processed
        through Paddle, our payment provider, back to your original payment
        method.
      </p>

      <h2>How to ask for a refund</h2>
      <p>
        Send us a message through the <Link to="/contact">contact page</Link>{" "}
        with the email address you used to buy, or reply to your Paddle receipt
        email.
      </p>

      <h2>Try first</h2>
      <p>
        The South Africa, New Zealand and Fiji anthems are free to open,
        so you can see what you&apos;re buying before you pay.
      </p>
    </article>
  );
}
