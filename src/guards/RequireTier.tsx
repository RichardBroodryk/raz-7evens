import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { getStoredTier, getToken, getUserTier } from "../services/auth";

/**
 * REQUIRE ACTIVE (PAID) ACCESS
 * --------------------------------------------------
 * Being logged in is not enough: the account must have
 * paid. The backend (/api/subscription) is the source of
 * truth. A locally stored "active" flag lets returning
 * paid users in instantly while the check runs, but the
 * backend answer always wins.
 *
 * - No token          -> /login
 * - Backend: inactive -> /checkout (purchase flow)
 * - Backend: active   -> render the paid page
 */

type RequireTierProps = {
  children: ReactNode;
};

type CheckState = "checking" | "active" | "inactive";

export default function RequireTier({ children }: RequireTierProps) {
  const location = useLocation();
  const isDev = process.env.NODE_ENV === "development";
  const token = getToken();

  const [state, setState] = useState<CheckState>(() =>
    getStoredTier() === "active" ? "active" : "checking"
  );

  useEffect(() => {
    if (isDev || !token) return;

    let cancelled = false;

    getUserTier().then((tier) => {
      if (!cancelled) {
        setState(tier === "active" ? "active" : "inactive");
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isDev, token]);

  if (isDev) {
    return <>{children}</>;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (state === "inactive") {
    return (
      <Navigate
        to="/checkout"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  if (state === "checking") {
    return (
      <div style={{ padding: "4rem 1rem", textAlign: "center" }}>
        Checking your access…
      </div>
    );
  }

  return <>{children}</>;
}
