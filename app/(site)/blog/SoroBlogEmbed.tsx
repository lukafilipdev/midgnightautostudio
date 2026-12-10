"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const EMBED_MARKER = "data-soro-embed";
const EMBED_TITLE_SUFFIX = " | midnightautostudio.com";

/**
 * Official Soro (trysoro.com) blog embed, made safe for the App Router.
 *
 * - The script is injected only on /blog, after hydration, so it never blocks
 *   rendering and never runs on other pages.
 * - Exactly one copy runs per visit to /blog: any leftover tag is removed
 *   before injecting, and React Strict Mode's mount → unmount → mount is
 *   absorbed by deferring injection by a tick (the first tick is cancelled).
 * - The Soro script is written to run again when its container is re-mounted
 *   (client-side navigation away and back), so we re-inject on each mount.
 * - `initialHtml` is the server-rendered copy of the same content. It lives
 *   inside #soro-blog via dangerouslySetInnerHTML, which React never diffs, so
 *   the embed can replace it without hydration conflicts.
 * - On unmount we remove the tags the embed added to <head> and undo its
 *   title / canonical changes if they are still in place.
 */
export function SoroBlogEmbed({ src, initialHtml }: { src: string; initialHtml: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const originalTitle = document.title;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const originalCanonical = canonical?.getAttribute("href") ?? null;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const originalDescription = description?.getAttribute("content") ?? null;

    let script: HTMLScriptElement | null = null;
    let observer: MutationObserver | null = null;

    const timer = window.setTimeout(() => {
      document.querySelectorAll(`script[${EMBED_MARKER}]`).forEach((s) => s.remove());

      script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.setAttribute(EMBED_MARKER, "");
      script.onerror = () => setStatus("error");
      document.body.appendChild(script);

      // "ready" once the embed has rendered its own root into the container.
      const container = containerRef.current;
      if (container) {
        observer = new MutationObserver(() => {
          if (container.querySelector(".soro-blog:not([data-ssr])")) {
            setStatus("ready");
            observer?.disconnect();
          }
        });
        observer.observe(container, { childList: true });
      }
    }, 0);

    return () => {
      window.clearTimeout(timer);
      observer?.disconnect();
      script?.remove();
      document.getElementById("soro-blog-jsonld")?.remove();

      if (document.title.endsWith(EMBED_TITLE_SUFFIX)) document.title = originalTitle;
      const embedChangedCanonical =
        canonical?.isConnected && canonical.getAttribute("href") !== originalCanonical;
      if (embedChangedCanonical && originalCanonical !== null) {
        canonical!.setAttribute("href", originalCanonical);
        if (description?.isConnected && originalDescription !== null) {
          description.setAttribute("content", originalDescription);
        }
      }
    };
  }, [src]);

  return (
    <div className="soro-host relative">
      <div
        id="soro-blog"
        ref={containerRef}
        className="min-h-[320px]"
        dangerouslySetInnerHTML={{ __html: initialHtml }}
      />

      {status === "loading" && !initialHtml && (
        <div role="status" className="absolute inset-x-0 top-0 flex items-center justify-center gap-3 py-12 text-sm text-white/50">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/15 border-t-white/70" aria-hidden="true" />
          Nalaganje člankov …
        </div>
      )}

      {status === "error" && !initialHtml && (
        <div role="alert" className="absolute inset-x-0 top-0 mx-auto max-w-xl py-12 text-center text-sm text-white/60">
          Članki se trenutno ne morejo naložiti. Poskusite znova kasneje ali nas{" "}
          <Link href="/kontakt" className="underline underline-offset-4 hover:text-white">
            kontaktirajte
          </Link>
          .
        </div>
      )}
    </div>
  );
}
