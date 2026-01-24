import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { CourseResponse, UseCoursesParams } from './types/courseHooksType';
// import { useAppSelector } from '@/src/store/hooks';

const fetchCourses = async (params: UseCoursesParams = {}) => {
    const { data } = await api.get<CourseResponse>('/course', { params });
    return data;
};

export const useCourses = (overrides: UseCoursesParams = {}) => {
    // const { currentType, searchQuery, page, limit } = useAppSelector((state) => state.course);

    // Default values until redux slice is implemented
    const page = 1;
    const limit = 10;
    const searchQuery = '';
    const currentType = 'all';

    const params: UseCoursesParams = {
        page,
        limit,
        ...(searchQuery ? { search: searchQuery } : {}),
        ...(currentType !== 'all' ? { type: currentType } : {}),
        ...overrides,
    };

    const { data, isLoading, error, refetch } = useQuery({
        queryKey: ['courses', params],
        queryFn: () => fetchCourses(params),
        placeholderData: (previousData) => previousData,
    });

    return { data, isLoading, error, refetch };
};
