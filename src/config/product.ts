// =====================================================
// RAZ 7EVENS — PRODUCT SETTINGS
// One place for the name, price and free taster anthems.
// The price shown here must match the Paddle price
// (PADDLE_PRICE_RAZ_7EVENS on the backend).
// =====================================================

import { getToken, getStoredTier } from "../services/auth";

export { PRODUCT_KEY } from "./productKey";
export const PRODUCT_NAME = "RAZ 7evens";
export const PRODUCT_TAGLINE = "Men's and women's Sevens";
export const PRICE = "$4.99";
export const PRICE_NOTE = "Once-off payment · no subscription";
export const TRAZ_URL = "https://www.t-raz.co.za";

// Anthems anyone can open without an account (the free taster).
export const FREE_ANTHEMS = ["south-africa", "new-zealand", "fiji"];

// Anthems shown in 7evens: nations on the Sevens circuit (and host Hong Kong).
// England's anthem is also Great Britain's ("God Save the King").
export const SEVENS_ANTHEMS = [
  "south-africa", "new-zealand", "fiji", "australia", "argentina", "france",
  "spain", "japan", "england", "brazil", "hong-kong",
];

export function hasPaidAccess(): boolean {
  return Boolean(getToken()) && getStoredTier() === "active";
}

export function isFreeAnthem(nationId?: string): boolean {
  return Boolean(nationId && FREE_ANTHEMS.includes(nationId));
}
