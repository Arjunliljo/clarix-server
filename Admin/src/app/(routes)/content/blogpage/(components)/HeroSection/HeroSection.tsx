import Headline from "./(components)/Headline";
import SearchBar from "./(components)/SearchBar";
import Newsletter from "./(components)/Newsletter";

export default function HeroSection() {
    return (
        <div className="flex flex-col gap-6">
            <Headline />
            <SearchBar />
            <Newsletter />
        </div>
    );
}

