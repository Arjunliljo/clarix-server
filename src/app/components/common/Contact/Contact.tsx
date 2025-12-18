"use client";

import GridWrapper from "@/components/Ui/GridWrapper";
import ContactLeftBody from "./ContactLeftBody";
import ContactRightBody from "./ContactRightBody";
import ContentWrapper from "@/components/Ui/ContentWrapper";

export default function Contact() {
  return (
    <ContentWrapper className="px-4 md:px-0">
    <GridWrapper colsDesktop={2}  className="justify-items-start md:justify-items-start">
      <ContactLeftBody />
      <ContactRightBody />
    </GridWrapper>
    </ContentWrapper>
  );
}
