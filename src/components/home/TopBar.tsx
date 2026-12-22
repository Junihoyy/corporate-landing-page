import Image from "next/image";
import Link from "next/link";

interface TopBarSocialItem {
  label: string;
  href: string;
  icon: string;
}

const TOPBAR_SOCIALS: TopBarSocialItem[] = [
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "/images/home/topbar-social-instagram.svg",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "/images/home/topbar-social-facebook.svg",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/6281399096871",
    icon: "/images/home/topbar-social-whatsapp.svg",
  },
  {
    label: "Email",
    href: "mailto:multikonerindotama@gmail.com",
    icon: "/images/home/topbar-social-email.svg",
  },
];

const STYLES = `
@keyframes tb-slide-down {
  from { transform: translateY(-100%); opacity: 0; }
  to { transform: none; opacity: 1; }
}
@keyframes tb-flow {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}
@keyframes tb-ping {
  0% { transform: scale(1); opacity: 0.7; }
  80%, 100% { transform: scale(2.6); opacity: 0; }
}
.tb-enter { animation: tb-slide-down 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
.tb-flow {
  background-image: linear-gradient(90deg, transparent, #f4a261, #ffffff, #f4a261, transparent);
  background-size: 50% 100%;
  background-repeat: repeat-x;
  animation: tb-flow 6s linear infinite;
}
.tb-ping { animation: tb-ping 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
@media (prefers-reduced-motion: reduce) {
  .tb-enter, .tb-flow, .tb-ping { animation: none; }
}
`;

export default function TopBar() {
  return (
    <div className="tb-enter relative z-30 w-full bg-[#537895] text-white shadow-[0px_2px_2px_0px_rgba(0,0,0,0.25)]">
      <style>{STYLES}</style>

      <div className="mx-auto flex min-h-[44px] w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-2 sm:px-12 lg:h-[50px] lg:flex-nowrap lg:px-[70px] lg:py-0">
        {/* Left Contact Info */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 sm:gap-x-[40px]">
          <a
            href="tel:+6281399096871"
            className="group inline-flex items-center gap-[7px] font-poppins text-[12px] font-semibold leading-normal text-white transition-colors hover:text-[#f4a261] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image
              src="/images/home/topbar-phone.svg"
              alt=""
              width={12}
              height={12}
              aria-hidden="true"
              className="size-[11.75px] shrink-0 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110"
            />
            <span>0813 9909 6871</span>
          </a>

          <a
            href="mailto:multikonerindotama@gmail.com"
            className="group hidden items-center gap-[6px] font-poppins text-[12px] font-semibold leading-normal text-white transition-colors hover:text-[#f4a261] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
          >
            <Image
              src="/images/home/topbar-email.svg"
              alt=""
              width={14}
              height={12}
              aria-hidden="true"
              className="h-[12px] w-[14px] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
            <span>multikonerindotama@gmail.com</span>
          </a>
        </div>

        {/* Right Location & Social Icons */}
        <div className="flex items-center gap-4 lg:gap-[15px]">
          <div className="hidden items-center gap-[7px] font-poppins text-[12px] font-semibold leading-normal text-white lg:inline-flex">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="tb-ping absolute inline-flex size-full rounded-full bg-emerald-300" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            <span>24/7 Service</span>
            <span aria-hidden="true" className="mx-1 h-3 w-px bg-white/40" />
          </div>

          <div className="hidden items-center gap-[7px] font-poppins text-[12px] font-semibold leading-normal text-white md:inline-flex">
            <Image
              src="/images/home/topbar-location.svg"
              alt=""
              width={8}
              height={11}
              aria-hidden="true"
              className="h-[11px] w-[8px] shrink-0"
            />
            <span>Jakarta, Jawa Barat</span>
          </div>

          <div className="flex items-center gap-[10px]">
            {TOPBAR_SOCIALS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                aria-label={item.label}
                className="inline-flex size-[25px] shrink-0 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-0.5 hover:scale-110 hover:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Image
                  src={item.icon}
                  alt=""
                  width={25}
                  height={25}
                  aria-hidden="true"
                  className="size-[25px]"
                />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Animated accent line */}
      <span
        aria-hidden="true"
        className="tb-flow pointer-events-none absolute inset-x-0 bottom-0 h-px opacity-70"
      />
    </div>
  );
}
