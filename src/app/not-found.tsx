import { Button } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";

/* Shown for any address that doesn't exist. */
export default function NotFound() {
  return (
    <main className="bg-white">
      <section className="flex min-h-svh flex-col justify-between px-5 pt-[90px] pb-5 md:pt-[140px]">
        <h1 className="text-h1 text-center">Page not found</h1>
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="text-copy max-w-[453px] text-[#555] md:text-grey">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <div className="flex gap-[10px]">
            <Button href="/" label="Go to homepage" className="w-[217px]" />
            <Button href="/projects" label="Our projects" variant="light" className="w-[217px]" />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
