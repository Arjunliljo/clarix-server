import { PageHeader } from "@/src/components/common/PageHeader";
import HeroSection from "./(components)/HeroSection";
import SecondSection from "./(components)/SecondSection";
import ThirdSection from "./(components)/ThirdSection";

export default function CareersPage() {
    return (
        <div>
            <PageHeader title="Careers Page" />
            <div className="flex flex-col gap-6 max-w-[55rem] mx-auto py-5 mt-6">
                <HeroSection />
                <SecondSection />
                <ThirdSection />
            </div>
        </div>
    );
}


