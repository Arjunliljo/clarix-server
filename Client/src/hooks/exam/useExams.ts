
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export interface Exam {
    _id: string;
    shortName: string;
    fullName: string;
    registrationDate: string;
    examDate: string;
    resultPublishDate: string;
    qualificationRequired: string[];
    collegesAccepting: number;
    officialWebsite: string;
    description: string;
    isActive: boolean;
    logo: string;
}

interface ExamsResponse {
    success: boolean;
    data: {
        exams: Exam[];
        pagination: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    };
    message: string;
}

const fetchExams = async (page: number = 1, limit: number = 8) => {
    const response = await axios.get<ExamsResponse>(`${API_URL}/exam`, {
        params: { page, limit },
    });
    return response.data;
};

export const useExams = (page: number = 1, limit: number = 8) => {
    return useQuery({
        queryKey: ['exams', page, limit],
        queryFn: () => fetchExams(page, limit),
    });
};
