import { useEffect, useState } from "react";

const COUNTER_URL =
  "https://counterapi.com/api/vinumahantheshvinu-portfolio/view/site-visits?unique=true";

export default function VisitorCounter() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    let active = true;

    fetch(COUNTER_URL, { cache: "no-store" })
      .then((response) => {
        if (!response.ok) throw new Error("Visitor counter unavailable");
        return response.json();
      })
      .then((data) => {
        const value = Number(data.value);
        if (active && Number.isFinite(value)) setCount(value);
      })
      .catch(() => {
        if (active) setCount(null);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="visitor-counter" aria-label="Total unique site visitors">
      <span className="visitor-counter-label">VISITORS</span>
      <strong aria-live="polite">
        {count === null ? "—" : count.toLocaleString()}
      </strong>
      <span className="visitor-counter-period">ALL TIME</span>
    </div>
  );
}
