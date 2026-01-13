import EngineeringAndTechnology from "./components/EngineeringAndTechnology";
import MedicalHealthCare from "./components/MedicalHealthCare";
import StreamDetails from "./components/StreamDetails";

export default function Streams() {
    return (
        <div className="flex flex-col gap-6">
            <StreamDetails />
            <EngineeringAndTechnology />
            <MedicalHealthCare />
        </div>
    );
}