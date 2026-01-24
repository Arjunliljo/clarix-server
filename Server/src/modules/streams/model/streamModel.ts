import { Schema, model } from 'mongoose';

interface CallToActionButton {
    topCoursesButton: string;
    topCoursesLink: string;
    popularCareersButton: string;
    popularCareersLink: string;
}

interface Stream {
    title: string;
    subheadline: string;
    image: string;
    enabled: boolean;
    callToActionButtons: CallToActionButton;
}

const callToActionButtonSchema = new Schema<CallToActionButton>({
    topCoursesButton: { type: String, required: true, trim: true },
    topCoursesLink: { type: String, required: true, trim: true },
    popularCareersButton: { type: String, required: true, trim: true },
    popularCareersLink: { type: String, required: true, trim: true },
}, { _id: false });

const streamSchema = new Schema<Stream>({
    title: { type: String, required: true, trim: true },
    subheadline: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true },
    callToActionButtons: { type: callToActionButtonSchema, required: true },
}, {
    timestamps: true,
});

export const Stream = model<Stream>('Stream', streamSchema);