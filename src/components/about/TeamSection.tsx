"use client";

import Image from "next/image";
import Link from "next/link";
import { type PointerEvent, useEffect, useRef, useState } from "react";

interface TeamSocialLink {
  label: string;
  href: string;
  icon: string;
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Opsional: isi bila ingin menampilkan sosial media per orang/tim. */
  socials?: TeamSocialLink[];
}

/**
 * Kartu ini memakai nama tim/divisi sebagai pengganti nama orang.
 * Untuk menampilkan nama asli, ganti `name` dan `role` di sini.
 */
const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "member-1",
    name: "Workshop Team",
    role: "Stainless Steel Works",
    description:
      "Cabinet sinks, tables, and custom stainless steel pieces made to fit your kitchen.",
    image: "/images/about/team-member-1.png",
    imageAlt: "Engineering workshop team fabricating stainless steel sinks",
  },
  {
    id: "member-2",
    name: "Installation Team",
    role: "Setup & Installation",
    description:
      "We install every unit and make sure everything is ready to use.",
    image: "/images/about/team-member-2.png",
    imageAlt: "Technical staff assembling commercial kitchen equipment",
  },
  {
    id: "member-3",
    name: "Quality Inspection",
    role: "Checked Before Handover",
    description:
      "Each piece of equipment is inspected so your kitchen runs smoothly from day one.",
    image: "/images/about/team-member-3.png",
    imageAlt: "Workshop specialists inspecting stainless steel units",
  },
  {
    id: "member-4",
    name: "Customer Care",
    role: "Consultation & Support",
    description:
      "From first consultation to your order, our sales team is here for you, 24/7.",
    image: "/images/about/team-member-3.png",
    imageAlt: "Multikon Erindotama fabrication team at workstation",
  },
];

const HEADING_WORDS: Array<{ text: string; accent?: boolean }> = [
  { text: "Meet" },
  { text: "The" },
  { text: "Faces" },
  { text: "Behind", accent: true },
  { text: "The", accent: true },
  { text: "Company", accent: true },
];

/** Menandai kapan sebuah elemen pertama kali masuk viewport. */
function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

const STYLES = `
.tm-reveal {
  opacity: 0;
  transform: translateY(36px);
  transition:
    opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.tm-in .tm-reveal { opacity: 1; transform: none; }

.tm-word { display: inline-block; overflow: hidden; vertical-align: bottom; padding-bottom: 0.08em; }
.tm-word > span {
  display: inline-block;
  transform: translateY(110%);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: var(--d, 0ms);
}
.tm-in .tm-word > span { transform: none; }

.tm-line {
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s;
}
.tm-in .tm-line { transform: scaleX(1); }

.tm-photo::after {
  content: "";
  position: absolute;
  inset: 0;
  width: 45%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transform: translateX(-140%) skewX(-20deg);
  transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}
.tm-card:hover .tm-photo::after { transform: translateX(320%) skewX(-20deg); }

@media (prefers-reduced-motion: reduce) {
  .tm-reveal, .tm-word > span, .tm-line { opacity: 1; transform: none; transition: none; }
  .tm-photo::after { display: none; }
}
`;

function TeamCard({ member, index }: { member: TeamMember; index: number }) {
  const tiltRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(px * 7).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-py * 7).toFixed(2)}deg`);
  };

  const reset = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <div
      className="tm-reveal"
      style={{ ["--d" as string]: `${400 + index * 120}ms` }}
    >
      <div
        ref={tiltRef}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="tm-card group relative"
        style={{
          transform:
            "perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          transition: "transform 0.25s ease-out",
        }}
      >
        <article className="relative pl-2">
          {/* Top Photo */}
          <div className="tm-photo relative aspect-295/193 w-full overflow-hidden rounded-tl-[14px] shadow-[0_22px_40px_-26px_rgba(9,32,63,0.8)]">
            <Image
              src={member.image}
              alt={member.imageAlt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 295px"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>

          {/* Bottom Info Card */}
          <div className="relative rounded-tr-[17.71px] rounded-br-[17.71px] border-r-[3.69px] border-b-[3.69px] border-[#f4a261] bg-white px-3.5 pt-5.5 pb-4 transition-all duration-500 group-hover:border-[#537895]">
            {/* Overlapping Name Ribbon */}
            <div className="absolute -top-4.5 -left-2">
              <div className="flex h-[32.57px] w-43.5 items-center rounded-r-[13.28px] bg-[#537895] px-4.5 py-1.75 shadow-[0_10px_18px_-10px_rgba(9,32,63,0.8)] transition-all duration-500 group-hover:w-47.5 group-hover:bg-[#f4a261]">
                <h3 className="font-poppins text-[12px] leading-normal font-semibold text-white">
                  {member.name}
                </h3>
              </div>
              <Image
                src="/images/home/blogs-ribbon-fold.svg"
                alt=""
                width={8}
                height={9}
                aria-hidden="true"
                className="h-[8.85px] w-[8.12px]"
              />
            </div>

            {/* Role */}
            <p className="font-poppins text-[12px] leading-normal font-semibold text-[#f4a261] underline underline-offset-2">
              {member.role}
            </p>

            <p className="mt-1.5 font-poppins text-[13px] leading-relaxed text-[#09203f]/80">
              {member.description}
            </p>

            {/* Social Links (opsional) */}
            {member.socials && member.socials.length > 0 && (
              <div className="mt-2.5 flex items-center gap-7">
                {member.socials.map((social) => (
                  <Link
                    key={`${member.id}-${social.label}`}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on ${social.label}`}
                    className="inline-flex size-7 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-0.5 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#f4a261]"
                  >
                    <Image
                      src={social.icon}
                      alt=""
                      width={26}
                      height={26}
                      aria-hidden="true"
                      className="size-6.5"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}

export default function TeamSection() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="team-heading"
      className={`relative w-full overflow-hidden bg-white py-14 sm:py-20 lg:py-0 ${
        inView ? "tm-in" : ""
      }`}
    >
      <style>{STYLES}</style>

      {/* Soft background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(rgba(83,120,149,0.14) 1px, transparent 1px)",
            backgroundSize: "26px 26px",
            maskImage:
              "radial-gradient(ellipse at 80% 20%, black 10%, transparent 65%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at 80% 20%, black 10%, transparent 65%)",
          }}
        />
      </div>

      <div className="relative mx-auto w-full max-w-360 px-6 sm:px-12 lg:min-h-152.75 lg:px-17.5 lg:pt-15.25 lg:pb-18.25">
        {/* Header */}
        <div className="max-w-138.75">
          <div className="tm-reveal flex items-center gap-3">
            <span
              aria-hidden="true"
              className="tm-line block h-0.5 w-8 shrink-0 bg-[#f4a261]"
            />
            <span className="font-inter text-base leading-normal font-semibold text-[#537895] sm:text-[20px]">
              Our Team
            </span>
          </div>

          <h2
            id="team-heading"
            className="mt-0.5 font-poppins text-[32px] leading-[1.24] font-bold text-[#537895] sm:text-[40px] lg:text-[48px] lg:leading-16.5"
          >
            {HEADING_WORDS.map((word, i) => (
              <span key={`${word.text}-${i}`}>
                <span
                  className={`tm-word ${word.accent ? "text-[#f4a261]" : ""}`}
                >
                  <span style={{ ["--d" as string]: `${100 + i * 80}ms` }}>
                    {word.text}
                  </span>
                </span>{" "}
              </span>
            ))}
          </h2>
        </div>

        {/* 4-Column Team Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-9.5 lg:grid-cols-4 lg:gap-9.25">
          {TEAM_MEMBERS.map((member, index) => (
            <TeamCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
