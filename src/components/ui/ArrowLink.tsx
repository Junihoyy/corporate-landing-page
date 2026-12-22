import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ArrowLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Tombol pil dengan lingkaran panah. Dipakai di semua section yang punya
 * tombol "View more" atau "View all".
 */
export default function ArrowLink({
  href,
  children,
  className = "",
}: ArrowLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex h-[50px] items-center gap-1 rounded-full bg-[#dee4ed] p-1 transition-colors duration-200 hover:bg-[#d2dbe7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895] ${className}`}
    >
      <span className="inline-flex h-full items-center rounded-full bg-[#537895] px-7 font-montserrat text-base font-semibold text-white transition-colors duration-200 group-hover:bg-[#466883]">
        {children}
      </span>
      <span className="grid size-[42px] place-items-center rounded-full bg-[#f4a261] text-[#16283b] transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
        <ArrowRight className="size-[18px]" aria-hidden="true" />
      </span>
    </Link>
  );
}
