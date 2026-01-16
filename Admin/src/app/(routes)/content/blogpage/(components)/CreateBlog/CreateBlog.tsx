import Headline from "../HeroSection/(components)/Headline";
import UploadSection from "./components/UploadSection";
import Customize from "./components/Customize";

export default function CreateBlog() {
    return (
        <div className="flex flex-col gap-6">
            <Headline />
            <UploadSection />
            <Customize />
        </div>
    );
}

