import Link from "next/link";

export default function ServicesHeroBanner() {
  return (
    <section
      aria-labelledby="services-page-heading"
      className="w-full bg-[#537895] text-white"
    >
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-12 sm:py-16 lg:px-[70px] lg:py-20">
        <nav aria-label="Breadcrumb" className="font-poppins text-sm">
          <ol className="flex items-center gap-2">
            <li>
              <Link
                href="/"
                className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-semibold">
              Services
            </li>
          </ol>
        </nav>

        <h1
          id="services-page-heading"
          className="mt-4 font-poppins text-[36px] font-bold leading-tight sm:text-[44px] lg:text-[56px]"
        >
          Our Services
        </h1>

        <p className="mt-4 max-w-[640px] font-poppins text-base leading-7 sm:text-lg sm:leading-8">
          From the first consultation to long-term maintenance, one team looks
          after your kitchen.
        </p>

        <span
          aria-hidden="true"
          className="mt-6 block h-1 w-16 rounded-full bg-[#f4a261]"
        />
      </div>
    </section>
  );
}
