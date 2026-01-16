"use client";

import { useState } from "react";
import { Menu, Edit3, Plus } from "lucide-react";
import { ContentSection } from "@/src/components/ui/ContentSection";
import { Input } from "@/src/components/ui/input";
import { cn } from "@/lib/utils";

interface FooterLinkItem {
    id: string;
    label: string;
}

interface FooterCategoryProps {
    title: string;
    links: FooterLinkItem[];
    onAdd: () => void;
    onUpdate: (id: string, value: string) => void;
    columns?: number;
}

const FooterCategory = ({ title, links, onAdd, onUpdate, columns = 1 }: FooterCategoryProps) => (
    <div className="space-y-3">
        <h3 className="text-[14px] font-medium text-[#364440]">{title}</h3>
        <div className={cn("grid gap-4", columns === 2 ? "grid-cols-2" : "grid-cols-1")}>
            {links.map((link) => (
                <div key={link.id} className="relative group">
                    <Input
                        value={link.label}
                        onChange={(e) => onUpdate(link.id, e.target.value)}
                        className="h-[42px] pr-10 bg-[#fdfdfd] border-[#DEE7E4] focus-visible:ring-[#10B981] text-[12px]"
                    />
                    <Edit3 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#868F8B]" />
                </div>
            ))}
            <button
                onClick={onAdd}
                className="h-[42px] border border-dashed border-[#DEE7E4] rounded-lg bg-transparent hover:bg-gray-50 flex items-center justify-center gap-1 text-[12px] text-[#364440] transition-colors"
                style={{ padding: "8px" }}
            >
                <Plus className="w-4 h-4" />
                <span>Add</span>
            </button>
        </div>
    </div>
);

export default function FooterLink() {
    const [isEnabled, setIsEnabled] = useState(true);

    const [colleges, setColleges] = useState<FooterLinkItem[]>([
        { id: "1", label: "/Engineering Colleges" },
        { id: "2", label: "/Medical Colleges" },
        { id: "3", label: "/Management Colleges" },
        { id: "4", label: "/Law Colleges" },
    ]);

    const [courses, setCourses] = useState<FooterLinkItem[]>([]);
    const [exams, setExams] = useState<FooterLinkItem[]>([]);
    const [admissions, setAdmissions] = useState<FooterLinkItem[]>([]);
    const [scholarships, setScholarships] = useState<FooterLinkItem[]>([]);

    const [about, setAbout] = useState<FooterLinkItem[]>([
        { id: "a1", label: "/About Us" },
        { id: "a2", label: "/Careers" },
        { id: "a3", label: "/Contact" },
        { id: "a4", label: "/Compare Colleges" },
        { id: "a5", label: "/Jobs & Internships" },
    ]);

    const handleUpdate = (setter: any) => (id: string, value: string) => {
        setter((prev: FooterLinkItem[]) => prev.map(link => link.id === id ? { ...link, label: value } : link));
    };

    const handleAdd = (setter: any) => () => {
        setter((prev: FooterLinkItem[]) => [...prev, { id: Date.now().toString(), label: "/" }]);
    };

    return (
        <ContentSection
            id="footer-links"
            title="Footer"
            description="Main text that appears prominently in the who we are section"
            icon={<Menu className="w-4 h-4 text-[#10B981]" />}
            isEnabled={isEnabled}
            onToggle={setIsEnabled}
        >
            <div className="space-y-8">
                <FooterCategory
                    title="Explore Colleges"
                    links={colleges}
                    onAdd={handleAdd(setColleges)}
                    onUpdate={handleUpdate(setColleges)}
                    columns={2}
                />

                <FooterCategory
                    title="Courses"
                    links={courses}
                    onAdd={handleAdd(setCourses)}
                    onUpdate={handleUpdate(setCourses)}
                />

                <FooterCategory
                    title="Exams"
                    links={exams}
                    onAdd={handleAdd(setExams)}
                    onUpdate={handleUpdate(setExams)}
                />

                <FooterCategory
                    title="Admissions"
                    links={admissions}
                    onAdd={handleAdd(setAdmissions)}
                    onUpdate={handleUpdate(setAdmissions)}
                />

                <FooterCategory
                    title="Scholarships"
                    links={scholarships}
                    onAdd={handleAdd(setScholarships)}
                    onUpdate={handleUpdate(setScholarships)}
                />

                <FooterCategory
                    title="About"
                    links={about}
                    onAdd={handleAdd(setAbout)}
                    onUpdate={handleUpdate(setAbout)}
                    columns={2}
                />
            </div>
        </ContentSection>
    );
}
