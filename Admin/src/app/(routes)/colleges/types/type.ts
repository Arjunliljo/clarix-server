export interface College {
    id: string;
    name: string;
    location: string;
    type: string;
    status: string;
    courses: number;
    students: number;
    rating: number;
    image: string;
}

export interface CollegeListItemProps {
    college: College;
    isSelected: boolean;
    onToggleSelection: (id: string) => void;
    showDivider: boolean;
}

export type FormActionFooterProps = {
    onBack?: () => void;
    onNext?: () => void;
    isFirstTab?: boolean;
    isLastTab?: boolean;
};


export interface CourseData {
    id: string;
    name: string;
}


export type TimelineFieldProps = {
    id: string;
    name: string;
    placeholder: string;
};