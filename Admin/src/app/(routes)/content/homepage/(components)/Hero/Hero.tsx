import BackgroundMedia from "./components/BackgroundMedia";
import CallActionButton from "./components/CallActionButton";
import Headlines from "./components/Headlines";

export default function Hero() {
    return (
        <div className="flex flex-col gap-6">
            <Headlines />
            <CallActionButton />
            <BackgroundMedia />
        </div>
    );
}