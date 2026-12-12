"use client";

import { memo, useEffect, useRef } from "react";
import { JOBBER } from "@/lib/site";

const SCRIPT_ID = "jobber-work-request-snippet";
const STYLESHEET_ID = "jobber-work-request-stylesheet";

function ensureStylesheet() {
  if (document.getElementById(STYLESHEET_ID)) return;
  const link = document.createElement("link");
  link.id = STYLESHEET_ID;
  link.rel = "stylesheet";
  link.href = JOBBER.stylesheetHref;
  link.media = "screen";
  document.head.appendChild(link);
}

/**
 * Jobber's snippet reads clienthub_id and form_url from document.currentScript.
 * Inject one classic script after the mount node exists. async must be false
 * before the node is inserted so the browser does not force-async it.
 * A second effect (React strict mode or a later visit) must not add another copy
 * while the first script is still loading into the live mount node.
 */
function mountWorkRequest(container: HTMLElement) {
  if (container.querySelector("iframe")) return;

  const existing = document.getElementById(SCRIPT_ID);
  if (existing) {
    const targetId = existing.getAttribute("clienthub_id");
    const liveTarget = targetId ? document.getElementById(targetId) : null;
    if (liveTarget === container) return;
    existing.remove();
  }

  const script = document.createElement("script");
  script.id = SCRIPT_ID;
  script.src = JOBBER.scriptSrc;
  script.async = false;
  script.setAttribute("clienthub_id", JOBBER.containerId);
  script.setAttribute("form_url", JOBBER.formUrl);
  document.body.appendChild(script);
}

function JobberWorkRequestEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    ensureStylesheet();
    mountWorkRequest(container);

    return () => {
      const script = document.getElementById(SCRIPT_ID);
      const live = document.getElementById(JOBBER.containerId);
      if (script && live !== container) script.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      id={JOBBER.containerId}
      className="relative min-h-48 w-full"
    />
  );
}

const JobberWorkRequest = memo(JobberWorkRequestEmbed);

export default JobberWorkRequest;
