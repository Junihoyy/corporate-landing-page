import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";

export default function NotFound() {
  return (
    <section className="w-full bg-white py-24 sm:py-32">
      <div className="mx-auto flex w-full max-w-[720px] flex-col items-center px-6 text-center">
        <p className="font-poppins text-sm font-semibold text-[#b45a1b]">Error 404</p>
        <h1 className="mt-2 font-poppins text-[34px] font-bold leading-tight text-[#4f7390] sm:text-[44px]">
          Page not found
        </h1>
        <p className="mt-4 font-poppins text-base leading-7 text-[#3f4f5d]">
          The page you are looking for may have moved or no longer exists. You
          can go back to the home page or contact our team.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
          <ArrowLink href="/">Back to home</ArrowLink>
          <Link
            href="/contact"
            className="font-poppins text-[15px] font-semibold text-[#4f7390] underline underline-offset-4 hover:text-[#466883] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4f7390]"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
