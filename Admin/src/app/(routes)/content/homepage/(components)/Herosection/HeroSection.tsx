import CallActionButton from "./components/CallActionButton";
import Headlines from "./components/Headlines";

export default function HeroSection() {
    return (
        <div className="flex flex-col gap-6">
            <Headlines />
            <CallActionButton />
        </div>
    );
}