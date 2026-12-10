"use client";

import { useEffect, useRef, useState } from "react";

const KOBBE_ORIGIN = "https://app.kobbe.io";
const KOBBE_EMBED_URL =
  "https://app.kobbe.io/embed/embed_bf59bcc68031ad1a15eb9c675b9fc771/live?primaryColor=00c950&theme=light";

export function KobbeLiveVisitors() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(52);

  useEffect(() => {
    function handleMessage(event: MessageEvent<unknown>) {
      const iframe = iframeRef.current;
      if (!iframe || event.origin !== KOBBE_ORIGIN || event.source !== iframe.contentWindow) return;

      const data = event.data;
      if (
        !data ||
        typeof data !== "object" ||
        !("type" in data) ||
        data.type !== "kobbe:embed-widget-height" ||
        !("kind" in data) ||
        data.kind !== "live" ||
        !("height" in data) ||
        typeof data.height !== "number" ||
        !Number.isFinite(data.height) ||
        data.height <= 0
      ) {
        return;
      }

      setHeight(data.height);
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <iframe
      ref={iframeRef}
      id="kobbe-embed-live"
      src={KOBBE_EMBED_URL}
      width={288}
      height={height}
      className="block w-full max-w-72 overflow-hidden border-0 bg-transparent!"
      style={{ height }}
      loading="lazy"
      title="Kobbe live visitors"
      scrolling="no"
    />
  );
}
