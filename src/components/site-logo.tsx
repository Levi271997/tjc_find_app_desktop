import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

// The TJC logo with "Philippines" set underneath, right-aligned to the
// wordmark, so the site reads as the Philippine church.
export function SiteLogo({ priority = false }: { priority?: boolean }) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_NAME} home`}
      className="inline-flex flex-col items-end"
    >
      <Image
        src="/tjc-logo.png"
        alt=""
        width={505}
        height={65}
        priority={priority}
        className="h-8 w-auto sm:h-10"
      />
      <span className="mt-1 font-heading text-[0.6rem] leading-none font-bold tracking-[0.4em] text-navy uppercase sm:text-xs">
        Philippines
      </span>
    </Link>
  );
}
