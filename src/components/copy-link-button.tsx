import { Link } from "@raulmoracode/icons";
import { useEffect, useState } from "react";

type CopyStatus = "" | "Link copied" | "Unable to copy link";

export function CopyLinkButton() {
  const [status, setStatus] = useState<CopyStatus>("");

  useEffect(() => {
    if (!status) return;

    const timeoutId = window.setTimeout(() => setStatus(""), 2000);
    return () => window.clearTimeout(timeoutId);
  }, [status]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Link copied");
    } catch {
      setStatus("Unable to copy link");
    }
  };

  return (
    <div className="pointer-events-auto relative flex flex-col items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy page link"
        title="Copy page link"
        className="flex size-[39px] skew-y-12 cursor-pointer items-center justify-center rounded-lg border border-[var(--clr-main)] bg-[var(--clr-main)] text-[var(--background)] shadow-md transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clr-hover)]"
      >
        <Link className="size-5" data-icon="link" />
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
