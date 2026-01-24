export interface Course {
    _id: string;
    courseName: string;
    duration: string;
    courseFees: string;
    type: string;
    // Add other relevant fields as needed
    createdAt?: string;
    updatedAt?: string;
}

export interface MetaData {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

export interface CourseResponse {
    success: boolean;
    data: Course[];
    message: string;
}

export interface UseCoursesParams {
    page?: number;
    limit?: number;
    search?: string;
    type?: string;
    sortBy?: string;
    order?: 'asc' | 'desc';
}
