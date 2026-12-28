import { Share } from "@raulmoracode/icons";
import { useEffect, useState } from "react";

type ShareStatus = "" | "Link copied" | "Unable to share";

export function ShareButton() {
  const [status, setStatus] = useState<ShareStatus>("");

  useEffect(() => {
    if (!status) return;

    const timeoutId = window.setTimeout(() => setStatus(""), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const handleShare = async () => {
    const url = window.location.href;

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title: document.title, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus("Unable to share");
    }
  };

  return (
    <div className="pointer-events-auto relative flex flex-col items-center">
      <button
        type="button"
        onClick={handleShare}
        aria-label="Share this page"
        title="Share this page"
        className="flex h-10 skew-y-12 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--clr-border-card)] bg-[var(--clr-bg-badge)] px-4 text-[var(--clr-main)] transition-colors hover:bg-[var(--clr-bg-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clr-hover)]"
      >
        <Share className="size-5" data-icon="share" />
        <span className="text-sm font-medium leading-none">share</span>
      </button>
      <span
        role="status"
        aria-live="polite"
        className="absolute top-full mt-2 whitespace-nowrap text-xs text-[var(--clr-main)]"
      >
        {status}
      </span>
    </div>
  );
}
