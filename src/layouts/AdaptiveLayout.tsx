import { getToken } from "../services/auth";
import AppLayout from "./AppLayout";
import PublicLayout from "./PublicLayout";

/**
 * Pages that are open to everyone (the free taster anthems) use the
 * full app shell for logged-in members and the public shell for visitors.
 */
export default function AdaptiveLayout() {
  return getToken() ? <AppLayout /> : <PublicLayout />;
}
