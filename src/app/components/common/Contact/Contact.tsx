"use client";

import GridWrapper from "@/components/Ui/GridWrapper";
import ContactLeftBody from "./ContactLeftBody";
import ContactRightBody from "./ContactRightBody";
import ContentWrapper from "@/components/Ui/ContentWrapper";

export default function Contact() {
  return (
    <ContentWrapper>
    <GridWrapper colsDesktop={2}  >
      <ContactLeftBody />
      <ContactRightBody />
    </GridWrapper>
    </ContentWrapper>
  );
}
