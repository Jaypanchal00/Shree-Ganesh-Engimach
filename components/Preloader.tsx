"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [phase, setPhase] = useState<"visible" | "hiding" | "done">("visible");

  useEffect(() => {
    let hideTimer: number;
    let doneTimer: number;

    const finish = () => {
      hideTimer = window.setTimeout(() => {
        setPhase("hiding");
        doneTimer = window.setTimeout(() => {
          setPhase("done");
        }, 380);
      }, 650);
    };

    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
      // Safety fallback so preloader never hangs on slow third-party requests
      const fallback = window.setTimeout(finish, 1400);
      return () => {
        window.removeEventListener("load", finish);
        window.clearTimeout(fallback);
        window.clearTimeout(hideTimer);
        window.clearTimeout(doneTimer);
      };
    }

    return () => {
      window.clearTimeout(hideTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`sge-preloader ${phase === "hiding" ? "is-hiding" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Shree Ganesh Engimach"
    >
      <div className="sge-preloader__box">
        <div className="sge-preloader__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/main-logo-v2.png"
            alt="Shree Ganesh Engimach"
            width={210}
            height={58}
            loading="eager"
          />
        </div>
        <div className="sge-preloader__ring" aria-hidden="true" />
        <p className="sge-preloader__text">
          Shree Ganesh Engimach · Odhav, Ahmedabad
        </p>
        <div className="sge-preloader__bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
