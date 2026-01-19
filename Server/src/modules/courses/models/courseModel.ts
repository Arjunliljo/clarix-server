import { Schema, Types, model } from 'mongoose';

export interface Course {
    name: string;
    stream: Types.ObjectId;
    type: 'Full Time' | 'Part Time' | 'Online' | 'Distance' | 'Other';
    duration: string;
    fees: number;
    intakeCapacity: number;
    eligibility: string;
    images: string[];
}

const courseSchema = new Schema<Course>(
    {
        name: { type: String, required: true, trim: true },
        stream: { type: Schema.Types.ObjectId, ref: 'Stream', required: true },
        type: {
            type: String,
            required: true,
            enum: ['Full Time', 'Part Time', 'Online', 'Distance', 'Other'],
        },
        duration: { type: String, required: true, trim: true },
        fees: { type: Number, required: true, min: 0 },
        intakeCapacity: { type: Number, required: true, min: 0 },
        eligibility: { type: String, required: true, trim: true },
        images: { type: [String], required: true, default: [] },
    },
    {
        timestamps: true,
        versionKey: false,
    },
);

export const Course = model<Course>('Course', courseSchema);