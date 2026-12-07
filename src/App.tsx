import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";
import type { ReactNode } from "react";

import ScrollToTop from "./utils/ScrollToTop";
import { getToken } from "./services/auth";
import RequireTier from "./guards/RequireTier";
import ExternalRedirect from "./components/ExternalRedirect";

/* ================= PUBLIC: SALES, ACCOUNT, LEGAL ================= */
import LandingPage from "./pages/LandingPage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage";
import TermsPage from "./pages/TermsPage";
import PrivacyPage from "./pages/PrivacyPage";
import RefundPage from "./pages/RefundPage";
import ContactPage from "./pages/ContactPage";
import CheckoutPage from "./pages/CheckoutPage";
import AccessPendingPage from "./pages/AccessPendingPage";

/* ================= ANTHEMS (free taster + members) ================= */
import NationalAnthemsDirectory from "./pages/NationalAnthemsDirectory";
import NationalAnthemPage from "./pages/NationalAnthemPage";

/* ================= SEVENS (members) ================= */
import SVNSPage from "./pages/SVNSPage";
import SVNSMatchesPage from "./pages/SVNSMatchesPage";
import SVNSPoolsPage from "./pages/SVNSPoolsPage";
import SVNSKnockoutsPage from "./pages/SVNSKnockoutsPage";
import MatchPage from "./pages/MatchPage";

/* ================= ACCOUNT ================= */
import ProfilePage from "./pages/ProfilePage";
import AccountSettingsPage from "./pages/AccountSettingsPage";

/* ================= LAYOUTS ================= */
import PublicLayout from "./layouts/PublicLayout";
import AppLayout from "./layouts/AppLayout";
import AdaptiveLayout from "./layouts/AdaptiveLayout";

/* ================= AUTH GUARD ================= */
function RequireAuth({ children }: { children: ReactNode }) {
  const token = getToken();
  const isDev = process.env.NODE_ENV === "development";

  if (!token && !isDev) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

/**
 * RAZ 7EVENS
 * Men's and women's Sevens only, plus the Sevens nations' anthems.
 * Same shared backend and account as the other RAZ apps
 * (product key "raz-7evens").
 */
export default function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/welcome" element={<Navigate to="/" replace />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/refunds" element={<RefundPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/access-pending" element={<AccessPendingPage />} />
        </Route>

        {/* Travel lives on the free T-RAZ site */}
        <Route path="/travel" element={<ExternalRedirect path="/sevens/" />} />

        {/* ================= FREE TASTER: ANTHEMS ================= */}
        <Route element={<AdaptiveLayout />}>
          <Route path="/anthems" element={<NationalAnthemsDirectory />} />
          <Route path="/anthems/:nationId" element={<NationalAnthemPage />} />
        </Route>

        {/* ================= MEMBERS ================= */}
        <Route
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/account/settings" element={<AccountSettingsPage />} />

          <Route
            element={
              <RequireTier>
                <Outlet />
              </RequireTier>
            }
          >
            <Route path="/home" element={<SVNSPage />} />
            <Route path="/svns" element={<SVNSPage />} />
            <Route path="/svns/matches" element={<SVNSMatchesPage />} />
            <Route path="/svns/pools" element={<SVNSPoolsPage />} />
            <Route path="/svns/knockouts" element={<SVNSKnockoutsPage />} />
            <Route path="/match/:id" element={<MatchPage />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
