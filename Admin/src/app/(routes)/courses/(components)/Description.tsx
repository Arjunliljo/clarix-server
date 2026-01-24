"use client";

import { useState } from "react";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Textarea } from "@/src/components/ui/textarea";
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/src/components/ui/accordion";

export default function Description() {
    const [description, setDescription] = useState("");
    const maxLength = 100;

    return (
        <AccordionItem
            value="basic"
            className="bg-white rounded-[16px] border !border-gray-400 px-4 py-2"
        >
            <AccordionTrigger className="hover:no-underline data-[state=open]:border-b rounded-none py-2 text-[18px] font-medium text-black !border-gray-200">
                Description
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 px-1">
                <div className="flex flex-col gap-4">
                    {/* Title Field */}
                    <div className="flex flex-col gap-2">
                        <Label
                            htmlFor="title"
                            className="text-[14px] font-medium text-[#364440]"
                        >
                            Title
                        </Label>
                        <Input
                            id="title"
                            placeholder="Title"
                            className="h-[45px] border-[#d3e0dc] rounded-[8px] !border-gray-400"
                        />
                    </div>

                    {/* Description Field */}
                    <div className="flex flex-col gap-2">
                        <Label
                            htmlFor="description"
                            className="text-[14px] font-medium text-[#364440]"
                        >
                            About the course
                        </Label>
                        <div className="border !border-gray-400 rounded-[8px] p-1 ">
                            <Textarea
                                id="description"
                                placeholder="Write a description about the course..."
                                className="bg-transparent border-none "
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                maxLength={maxLength}
                            />
                            <div className="text-right px-2 pb-1 text-[12px] text-[#364440]">
                                {description.length}/{maxLength}
                            </div>
                        </div>
                    </div>
                </div>
            </AccordionContent>
        </AccordionItem>
    );
}
