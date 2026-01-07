"use client"

import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import DatePickerCalendar from "./DatePickerCalendar"

type TimelineFieldProps = {
    id: string;
    name: string;
    placeholder: string;
};

export default function TimelineField({ id, name, placeholder }: TimelineFieldProps) {
    const [date, setDate] = React.useState<Date | null>(null)

    return (
        <div className="w-1/2">
            <DatePickerCalendar
                value={date || undefined}
                onChange={(newDate) => setDate(newDate)}
            >
                <button
                    type="button"
                    className={cn(
                        "w-full h-10 px-3 flex items-center justify-between rounded-lg border border-black/10 bg-white/70 hover:bg-white/80 transition-colors text-left font-normal cursor-pointer",
                        !date && "text-gray-400"
                    )}
                >
                    <div className="flex items-center gap-2 truncate">
                        <CalendarIcon className="h-4 w-4 text-gray-400 shrink-0" />
                        <span className="truncate text-sm">
                            {date ? format(date, "MM/dd/yyyy") : placeholder}
                        </span>
                    </div>
                </button>
            </DatePickerCalendar>
            <input type="hidden" id={id} name={name} value={date ? format(date, "MM/dd/yyyy") : ""} />
        </div>
    );
}
