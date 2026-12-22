import Image from "next/image";
import Link from "next/link";

interface CapabilityItem {
  title: string;
  description: string;
  icon: string;
  iconAlt: string;
}

const CAPABILITIES: CapabilityItem[] = [
  {
    title: "Project Consultation",
    description:
      "We plan the layout, equipment capacity, and kitchen workflow around your operation.",
    icon: "/images/home/why-choose-icon-custom.svg",
    iconAlt: "Custom project consultation icon",
  },
  {
    title: "Precision Installation",
    description:
      "Certified technicians set up, test, and optimize every unit before handover.",
    icon: "/images/home/why-choose-icon-working.svg",
    iconAlt: "Professional installation icon",
  },
  {
    title: "Ongoing Support",
    description:
      "Maintenance and responsive service keep your commercial kitchen ready every day.",
    icon: "/images/home/why-choose-icon-full-services.svg",
    iconAlt: "Full support service icon",
  },
];

export default function ProjectCapabilitiesSection() {
  return (
    <section
      aria-labelledby="project-capabilities-heading"
      className="w-full bg-[#f3f3f3] py-14 sm:py-20 lg:py-0"
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-10 px-6 sm:px-12 lg:min-h-[625px] lg:grid-cols-[minmax(0,515px)_minmax(0,1fr)] lg:items-center lg:gap-[100px] lg:px-[70px] lg:py-[84px]">
        <div>
          <div className="flex items-center gap-[12px]">
            <Image
              src="/images/home/why-choose-eyebrow-line.svg"
              alt=""
              width={31}
              height={2}
              aria-hidden="true"
              className="h-[2px] w-[31px]"
            />
            <span className="font-inter text-base font-semibold leading-normal text-[#537895] sm:text-[20px]">
              Start Your Project
            </span>
          </div>
          <h2
            id="project-capabilities-heading"
            className="mt-[2px] font-poppins text-[32px] font-bold leading-[1.25] text-[#537895] sm:text-[40px] lg:text-[48px] lg:leading-[59px]"
          >
            A kitchen designed to <span className="text-[#f4a261]">perform.</span>
          </h2>
          <p className="mt-5 max-w-[475px] font-poppins text-[16px] leading-[28px] text-[#6c757d]">
            Share your plans with our team. We turn operational requirements into
            kitchen spaces that are safe, practical, and built to last.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex h-[50px] w-[220px] items-center justify-between rounded-[24px] bg-[#dee4ed] pr-[6px] transition-colors hover:bg-[#d2dbe7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#537895]"
          >
            <span className="inline-flex h-[50px] w-[160px] items-center justify-center rounded-[24px] bg-[#537895] px-[10px] font-montserrat text-[18px] font-semibold text-white transition-colors group-hover:bg-[#466883]">
              Contact Us
            </span>
            <Image
              src="/images/home/button-arrow-circle.svg"
              alt=""
              width={42}
              height={42}
              aria-hidden="true"
              className="size-[42px] transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="overflow-hidden rounded-[24px] bg-[#537895] px-6 py-7 sm:px-10 lg:px-[41px] lg:py-[38px]">
          {CAPABILITIES.map((capability, index) => (
            <div key={capability.title}>
              <div className="flex items-start gap-5 sm:gap-[28px]">
                <div className="flex size-[60px] shrink-0 items-center justify-center sm:size-[76px]">
                  <Image
                    src={capability.icon}
                    alt={capability.iconAlt}
                    width={76}
                    height={76}
                    className="h-auto max-h-full w-auto max-w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="font-poppins text-[20px] font-bold leading-normal text-white sm:text-[24px]">
                    {capability.title}
                  </h3>
                  <p className="mt-1 font-poppins text-[14px] leading-normal text-white/95 sm:text-[15px]">
                    {capability.description}
                  </p>
                </div>
              </div>
              {index < CAPABILITIES.length - 1 && (
                <Image
                  src="/images/home/why-choose-divider.svg"
                  alt=""
                  width={544}
                  height={1}
                  aria-hidden="true"
                  className="my-6 h-px w-full object-cover"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
