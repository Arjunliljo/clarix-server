import ExploreCollege from "./components/ExploreCollege";
import StayUpdated from "./components/StayUpdated";
import StudentStories from "./components/StudentStories";
import Blogs from "./components/Blogs";

export default function ContentBlock() {
    return (
        <div className="flex flex-col gap-6">
            <ExploreCollege />
            <StayUpdated />
            <StudentStories />
            <Blogs />
        </div>
    )
}