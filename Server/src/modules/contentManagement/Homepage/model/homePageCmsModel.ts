import { Schema, model } from 'mongoose';

interface HeroSection {
    enabled: boolean;
    headline?: string;
    subHeadline?: string;
    paragraph?: string;
    PrimaryctaText?: string;
    PrimaryctaLink?: string;
    SecondaryctaText?: string;
    SecondaryctaLink?: string;
    images?: string[];

}

interface StreamItem {
    name?: string;
    icon?: string;
}

interface StreamsSection {
    enabled: boolean;
    title?: string;
    paragraph?: string;
    items: StreamItem[];
}

interface ContentBlock {
    title?: string;
    description?: string;
    image?: string;
}

interface ContentBlocksSection {
    enabled: boolean;
    blocks: ContentBlock[];
}

interface CareerHubSection {
    enabled: boolean;
    title?: string;
    paragraph?: string;
    images?: string[];
    logo?: string[];
}

interface FaqItem {
    question?: string;
    answer?: string;
}

interface FaqSection {
    enabled: boolean;
    title?: string;
    paragraph?: string;
    items: FaqItem[];
}

interface IHomePage {
    hero: HeroSection;
    streams: StreamsSection;
    contentBlocks: ContentBlocksSection;
    careerHub: CareerHubSection;
    faq: FaqSection;

}

const homePageSchema = new Schema<IHomePage>(
    {
        hero: {
            enabled: { type: Boolean, default: true },
            headline: String,
            subHeadline: String,
            paragraph: String,
            PrimaryctaText: String,
            PrimaryctaLink: String,
            SecondaryctaText: String,
            SecondaryctaLink: String,
            images: [String]
        },

        streams: {
            enabled: { type: Boolean, default: true },
            title: String,
            paragraph: String,
            items: [
                {
                    name: String,
                    icon: String,
                },
            ],
        },

        contentBlocks: {
            enabled: { type: Boolean, default: true },
            blocks: [
                {
                    title: String,
                    description: String,
                    image: String,
                },
            ],
        },

        careerHub: {
            enabled: { type: Boolean, default: true },
            title: String,
            paragraph: String,
            images: [String],
            logo: [String]
        },

        faq: {
            enabled: { type: Boolean, default: true },
            title: String,
            paragraph: String,
            items: [
                {
                    question: String,
                    answer: String,
                },
            ],
        },
    },
    { timestamps: true }
);

export const HomePage = model<IHomePage>('HomePage', homePageSchema);
