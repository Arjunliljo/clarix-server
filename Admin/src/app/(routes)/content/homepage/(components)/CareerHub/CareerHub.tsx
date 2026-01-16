import CareerSection from "./components/CareerSection";
import BackgroundImageSection from "./components/BackgroundImageSection";
import Companylogo from "./components/Companylogo";

export default function CareerHub() {
    return (
        <div className="flex flex-col gap-6">
            <CareerSection />
            <BackgroundImageSection />
            <Companylogo />
        </div>
    )
}

