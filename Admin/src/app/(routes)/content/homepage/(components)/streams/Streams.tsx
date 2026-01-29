"use client";

import EngineeringAndTechnology from "./components/EngineeringAndTechnology";
import MedicalHealthCare from "./components/MedicalHealthCare";
import StreamDetails from "./components/StreamDetails";
import { HomePageState } from "../../types";

interface StreamsProps {
    data: HomePageState;
    updateStreamsData: (updates: Partial<HomePageState['streams']>) => void;
}

export default function Streams({ data, updateStreamsData }: StreamsProps) {
    return (
        <div className="flex flex-col gap-6">
            <StreamDetails
                data={data.streams}
                updateData={(updates) => updateStreamsData({ ...data.streams, ...updates })}
            />
            <EngineeringAndTechnology
                item={data.streams.items?.[0]}
                updateItem={(updates) => {
                    const items = [...(data.streams.items || [])];
                    while (items.length < 1) items.push({});
                    items[0] = { ...(items[0] || {}), ...updates };
                    updateStreamsData({ ...data.streams, items });
                }}
            />
            <MedicalHealthCare
                item={data.streams.items?.[1]}
                updateItem={(updates) => {
                    const items = [...(data.streams.items || [])];
                    while (items.length < 2) items.push({});
                    items[1] = { ...(items[1] || {}), ...updates };
                    updateStreamsData({ ...data.streams, items });
                }}
            />
        </div>
    );
}