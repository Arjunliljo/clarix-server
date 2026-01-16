import { PageHeader } from "@/src/components/common/PageHeader";
import Headline from "./(components)/Headline";
import SecondSection from "./(components)/SecondSection";
import ThirdSection from "./(components)/ThirdSection";
import FourthSection from "./(components)/FourthSection";
import KeyStatistics from "./(components)/KeyStatistics";

export default function AboutUs() {
    return (
        <div>
            <PageHeader title="About Us" />
            <div className="flex flex-col gap-6 max-w-[55rem] mx-auto py-5 mt-6">
                <Headline />
                <SecondSection />
                <ThirdSection />
                <FourthSection />
                <KeyStatistics />
            </div>
        </div>
    );
}





