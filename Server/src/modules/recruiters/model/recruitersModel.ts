import { Schema, model } from 'mongoose';


interface Recruiters {
    name: string;
    jobTitle: string;
    hiringDuration: string;
    logo: string;
}

const recruitersSchema = new Schema<Recruiters>({
    name: { type: String, required: true, trim: true },
    jobTitle: { type: String, required: true, trim: true },
    hiringDuration: { type: String, required: true, trim: true },
    logo: { type: String, required: true, trim: true },
});

export const Recruiters = model<Recruiters>('Recruiters', recruitersSchema);