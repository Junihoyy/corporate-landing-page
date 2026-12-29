/**
 * Pintasan untuk pengguna keyboard agar bisa melompati navbar.
 * Taruh sebagai elemen pertama di <body> dan beri id="main-content" pada <main>.
 */
export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-poppins focus:text-sm focus:font-semibold focus:text-[#09203f] focus:shadow-lg"
    >
      Skip to main content
    </a>
  );
}
