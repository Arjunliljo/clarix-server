import { Button } from "@/components/common/Button";
import { ArrowRightIcon } from "@/components/common/Icons";

export default function FooterCTA() {
  return (
    <div className="">
      <div className="relative h-[350px] sm:h-[580px] overflow-hidden rounded-[30px] bg-[url('/images/footer-bg.png')] bg-cover bg-bottom px-6 py-14 text-center text-white sm:px-10 sm:py-16 lg:py-20">
        <div className="relative flex  flex-col items-center gap-6">
          <h2 className="text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-7xl">
            Ready to Find Your
            <br className="hidden sm:block" /> Perfect College?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-white/85 sm:text-base md:text-lg">
            Join thousands of students who found their dream college through
            <span className="font-medium"> Clarix Education.</span>
          </p>

          <div className="mt-6 flex justify-center">
            <Button
              variant="secondaryRound"
              size="lg"
              className="gap-4 border border-[#c6abff] bg-white text-[#513392] shadow-[0_14px_40px_rgba(0,0,0,0.25)] sm:px-8 sm:text-base"
            >
              <span>Start Your Search</span>
              <ArrowRightIcon width={24} height={24} fill="#513392" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
