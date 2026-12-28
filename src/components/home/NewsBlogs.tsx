"use client";

import Image from "next/image";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const VIEWPORT = { once: true, margin: "0px 0px -80px 0px" };

interface BlogPost {
  id: string;
  category: string;
  /** Format YYYY-MM-DD */
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href: string;
  featured: boolean;
}

/**
 * Contoh artikel. Buat halaman artikel sesuai nilai href,
 * atau ganti judul dan ringkasannya dengan artikel yang sebenarnya.
 */
const POSTS: BlogPost[] = [
  {
    id: "keep-stainless-steel-looking-new",
    category: "Tips & Care",
    date: "2025-03-17",
    readTime: "4 min read",
    title: "How to Keep Stainless Steel Kitchen Equipment Looking New",
    excerpt:
      "Simple daily and weekly cleaning habits that prevent stains, scratches, and rust on commercial stainless steel.",
    image: "/images/home/blogs-thumb-1.png",
    imageAlt: "Stainless steel kitchenware and commercial kitchen setup",
    href: "/news/keep-stainless-steel-looking-new",
    featured: true,
  },
  {
    id: "commercial-kitchen-layout",
    category: "Planning",
    date: "2025-03-03",
    readTime: "5 min read",
    title: "Five Questions to Ask Before Designing a Commercial Kitchen Layout",
    excerpt:
      "From workflow to ventilation, the decisions that shape how smoothly your team cooks and serves.",
    image: "/images/home/project-hotel-kitchen.png",
    imageAlt: "Commercial kitchen with stainless steel work stations",
    href: "/news/commercial-kitchen-layout",
    featured: false,
  },
  {
    id: "equipment-service-checklist",
    category: "Maintenance",
    date: "2025-02-20",
    readTime: "3 min read",
    title: "When to Service Your Kitchen Equipment: A Simple Checklist",
    excerpt:
      "The warning signs to watch for and the maintenance schedule that keeps refrigeration and cooking lines running.",
    image: "/images/home/project-bumn-installation.png",
    imageAlt: "Technician checking commercial kitchen equipment",
    href: "/news/equipment-service-checklist",
    featured: false,
  },
];

/** Format tanggal tetap di UTC agar hasil di server dan browser selalu sama. */
const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );

export default function NewsBlogs() {
  const reduce = useReducedMotion() ?? false;

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };
  const item: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      };
  const line: Variants = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { y: "110%" },
        show: { y: 0, transition: { duration: 0.8, ease: EASE } },
      };

  return (
    <section
      aria-labelledby="news-blogs-heading"
      className="w-full bg-white py-16 sm:py-20 lg:py-[85px]"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-12 lg:px-[70px]">
        {/* Baris atas */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="flex max-w-[751px] flex-col gap-1">
            <motion.p
              variants={item}
              className="flex items-center gap-3 font-inter text-base font-semibold text-[#537895] sm:text-[20px]"
            >
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#f4a261]" />
              News &amp; Blogs
            </motion.p>

            <h2
              id="news-blogs-heading"
              className="font-poppins text-[32px] font-bold leading-[1.2] sm:text-[40px] lg:text-[48px]"
            >
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#537895]">
                  Our Latest
                </motion.span>
              </span>
              <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <motion.span variants={line} className="block text-[#dd6f1f]">
                  Insights &amp; Updates
                </motion.span>
              </span>
            </h2>
          </div>

          <motion.div variants={item} className="shrink-0 lg:mb-2">
            <ArrowLink href="/news">View All Posts</ArrowLink>
          </motion.div>
        </motion.div>

        {/* Kartu artikel */}
        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={VIEWPORT}
          className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:mt-[53px] lg:grid-cols-3 lg:gap-x-[51px]"
        >
          {POSTS.map((post) => (
            <motion.li key={post.id} variants={item}>
              <article
                className={`group relative flex h-full flex-col transition-shadow duration-300 focus-within:shadow-[5px_5px_0_0_#f4a261] hover:shadow-[5px_5px_0_0_#f4a261] ${
                  post.featured ? "shadow-[5px_5px_0_0_#f4a261]" : ""
                }`}
              >
                {/* Foto dengan pita kategori yang menumpuk batas bawah */}
                <div className="relative h-[240px] w-full sm:h-[262px]">
                  <div className="absolute inset-0 overflow-hidden rounded-t-[24px]">
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 399px"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none"
                    />
                  </div>
                  <span className="absolute -bottom-[18px] -left-[11px] z-10 inline-flex items-center rounded-r-[18px] bg-[#537895] px-6 py-2.5 font-poppins text-base font-semibold text-white">
                    {post.category}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-full h-3 w-[11px] bg-[#2f4d68] [clip-path:polygon(0_0,100%_0,100%_100%)]"
                    />
                  </span>
                </div>

                {/* Isi */}
                <div
                  className={`flex flex-1 flex-col gap-2 rounded-br-[24px] border bg-white px-[18px] pb-5 pt-[34px] ${
                    post.featured ? "border-[#f4a261]" : "border-black/15"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-poppins text-sm font-medium text-[#537895]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      <time dateTime={post.date}>{formatDate(post.date)}</time>
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="size-4" aria-hidden="true" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="font-poppins text-[22px] font-bold leading-snug text-[#537895] sm:text-[24px]">
                    {post.title}
                  </h3>

                  <p className="font-poppins text-sm leading-6 text-[#5f6b76]">
                    {post.excerpt}
                  </p>

                  {/* Tautan ini diperluas ke seluruh kartu lewat ::after */}
                  <a
                    href={post.href}
                    className={`mt-auto inline-flex w-fit items-center gap-3 pt-2 font-poppins text-base font-semibold underline underline-offset-4 after:absolute after:inset-0 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#537895] ${
                      post.featured ? "text-[#b45a1b]" : "text-[#537895]"
                    }`}
                  >
                    Read more
                    <span className="sr-only"> about {post.title}</span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                  </a>
                </div>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
