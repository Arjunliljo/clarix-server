import { Schema, model } from 'mongoose';

interface Stream {
    title: string;
    shortDescription: string;
    image: string;
}

const streamSchema = new Schema<Stream>({
    title: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
});



export const Stream = model<Stream>('Stream', streamSchema);