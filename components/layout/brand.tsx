import Link from "next/link";
import Image from "next/image";

/** Official site logo: EVOBRAND AI wordmark + sphere (tagline lockup lives in the footer). */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-center ${className}`} aria-label="EVOBRAND AI, home">
      <Image
        src="/evobrand-ai-wordmark.png"
        alt="EVOBRAND AI"
        width={1647}
        height={249}
        className="h-7 w-auto shrink-0 object-contain transition-opacity group-hover:opacity-90 sm:h-8"
        priority
      />
    </Link>
  );
}
