import { useEffect } from "react";
import { useParams } from "react-router-dom";

/**
 * TRAVEL HAS MOVED TO T-RAZ
 * --------------------------------------------------
 * Tickets, flights, hotels, transport, matchday planning
 * and stadium guides now live on T-RAZ (Travel Rugby Anthem
 * Zone), a free sister site. Old RAZ links forward there.
 */

export const TRAZ = "https://www.t-raz.co.za";

// RAZ stadium slugs that have a matching T-RAZ stadium guide.
const STADIUM_MAP: Record<string, string> = {
  "allianz-stadium": "/stadiums/sydney-football-stadium/",
};

function Forwarding({ url }: { url: string }) {
  useEffect(() => {
    window.location.replace(url);
  }, [url]);

  return (
    <section style={{ padding: "4rem 1.25rem", textAlign: "center" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>Travel has moved to T-RAZ</h1>
      <p style={{ marginBottom: "1.25rem" }}>
        Our free rugby travel guide — Every Rugby Journey starts here...
      </p>
      <a href={url}>Continue to T-RAZ →</a>
    </section>
  );
}

export default function ExternalRedirect({ path }: { path: string }) {
  return <Forwarding url={`${TRAZ}${path}`} />;
}

export function StadiumRedirect() {
  const { slug } = useParams();
  const path = (slug && STADIUM_MAP[slug]) || "/";
  return <Forwarding url={`${TRAZ}${path}`} />;
}
