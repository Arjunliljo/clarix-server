import { GALLERY_IMAGES } from "@/app/utilities/DummyData";
import { Button } from "@/components/common/Button";
import SectionDescription from "@/components/common/Section/SectionDescription";
import SectionHeading from "@/components/common/Section/SectionHeading";
import ContentWrapper from "@/components/Ui/ContentWrapper";

const pills = [
  {
    label: "Campus",
    isActive: true,
  },
  {
    label: "Hostel",
    isActive: false,
  },
  {
    label: "Labs",
    isActive: false,
  },
  {
    label: "Events",
    isActive: false,
  },
];

export default function GallerySection() {
  return (
    <ContentWrapper>
      <div className="flex flex-col gap-4">
        <SectionHeading title="Gallery" />
        <SectionDescription className="max-w-[24rem]">
          Browse authentic images of the campus, facilities, events, and daily
          student life to get a true sense of the college atmosphere.
        </SectionDescription>

        <div className="flex gap-2">
          {pills.map((pill) => (
            <Button
              key={pill.label}
              variant={pill.isActive ? "primary" : "outline"}
            >
              {pill.label}
            </Button>
          ))}
        </div>

        <div className="flex flex-col gap-4 mt-8">
          {(() => {
            const galleryImages = GALLERY_IMAGES;

            /* Desktop / tablet layout: existing 3-image rows pattern */
            const desktopRows: string[][] = [];
            for (let i = 0; i < galleryImages.length; i += 3) {
              desktopRows.push(galleryImages.slice(i, i + 3));
            }

            /* Mobile layout: 2-image rows (one small, one big) */
            const mobileRows: string[][] = [];
            for (let i = 0; i < galleryImages.length; i += 2) {
              mobileRows.push(galleryImages.slice(i, i + 2));
            }

            return (
              <>
                {/* Desktop / tablet */}
                <div className="hidden md:flex flex-col gap-4">
                  {desktopRows.map((row, rowIndex) => {
                    const patternIndex = rowIndex % 3;
                    const smallImageIndex =
                      patternIndex === 0 ? 2 : patternIndex === 1 ? 1 : 0;

                    return (
                      <div key={rowIndex} className="grid grid-cols-5 gap-4">
                        {row.map((imageUrl, imageIndex) => {
                          const isSmall = imageIndex === smallImageIndex;
                          return (
                            <div
                              key={imageIndex}
                              className={`relative rounded-[16px] overflow-hidden h-[400px] ${
                                isSmall ? "col-span-1" : "col-span-2"
                              }`}
                            >
                              <img
                                src={imageUrl}
                                alt={`Gallery image ${
                                  rowIndex * 3 + imageIndex + 1
                                }`}
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>

                {/* Mobile: 2 images per row, alternating small position */}
                <div className="flex flex-col gap-3 md:hidden">
                  {mobileRows.map((row, rowIndex) => {
                    const smallImageIndex = rowIndex % 2 === 0 ? 1 : 0; // row 0: small second, row 1: small first

                    return (
                      <div key={rowIndex} className="grid grid-cols-3 gap-3">
                        {row.map((imageUrl, imageIndex) => {
                          const isSmall = imageIndex === smallImageIndex;
                          return (
                            <div
                              key={imageIndex}
                              className={`relative rounded-[16px] overflow-hidden h-[220px] ${
                                isSmall ? "col-span-1" : "col-span-2"
                              }`}
                            >
                              <img
                                src={imageUrl}
                                alt={`Gallery image ${
                                  rowIndex * 2 + imageIndex + 1
                                }`}
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      </div>

    </ContentWrapper>
  );
}
