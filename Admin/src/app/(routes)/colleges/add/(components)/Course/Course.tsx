"use client"

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import AddCourseDrawer from "./modals/AddCourseDrawer";
import { CourseData } from "../../../(types)/type";

interface CourseProps {
    formData: any;
    onUpdate: (field: string, value: any) => void;
}

export default function Course({ formData, onUpdate }: CourseProps) {
    const courses = formData.courses || [];
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    return (
        <div className="space-y-6 w-full pb-6">
            <div className="space-y-4">
                {courses.map((course: CourseData, index: number) => (
                    <div key={course.id} className="space-y-3">
                        <label className="text-sm font-medium text-gray-700 ml-1">
                            Course {index + 1}
                        </label>
                        <div className="flex items-center justify-between px-5 py-3 bg-white border border-black/5 rounded-2xl shadow-sm hover:border-black/10 transition-all group">
                            <span className="text-[14px] text-gray-600 font-medium leading-none">
                                {course.name}
                            </span>
                            <div className="flex items-center gap-2">
                                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                                    <Pencil className="w-4.5 h-4.5 stroke-[1.5]" />
                                </button>
                                <button className="p-2 text-red-400 hover:text-red-500 transition-colors">
                                    <Trash2 className="w-4.5 h-4.5 stroke-[1.5]" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="w-full h-14 flex items-center justify-center gap-2 border-2 border-dashed border-emerald-500/20 rounded-2xl bg-white hover:bg-emerald-50/20 hover:border-emerald-500/40 transition-all group cursor-pointer"
            >
                <Plus className="w-5 h-5 text-emerald-600/60 group-hover:scale-110 transition-transform" />
                <span className="text-sm font-semibold text-gray-500">Add New Course</span>
            </button>

            <AddCourseDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
            />
        </div>
    );
}
