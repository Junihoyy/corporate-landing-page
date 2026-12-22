export default function ProjectsHeroBanner() {
  return (
    <section
      aria-labelledby="projects-page-heading"
      className="w-full bg-[#537895]"
    >
      <div className="mx-auto flex min-h-[150px] w-full max-w-[1440px] items-center justify-center px-6 py-10 sm:min-h-[190px] sm:px-12 lg:h-[290px] lg:px-[70px]">
        <h1
          id="projects-page-heading"
          className="text-center font-poppins text-[32px] font-semibold leading-normal text-white sm:text-[40px] lg:text-[48px]"
        >
          Our Project <span className="text-[#f4a261]">Details</span>
        </h1>
      </div>
    </section>
  );
}
