import { PageHeader } from "@/src/components/common/PageHeader";
import Footer from "./(components)/Footer";
import NewLetter from "./(components)/NewLetter";
import FooterLink from "./(components)/FooterLink";

export default function ContentBlocksPage() {
    return (
        <div>
            <PageHeader title="Content Blocks" />
            <div className="flex flex-col gap-6 max-w-[55rem] mx-auto py-5 mt-6">
                <Footer />
                <NewLetter />
                <FooterLink />
            </div>
        </div>
    );
}



