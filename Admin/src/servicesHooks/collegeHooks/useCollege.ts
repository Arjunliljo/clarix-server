import { useQuery } from '@tanstack/react-query';
import api from '../../lib/api';
import { CollegesResponse, UseCollegesParams } from './types/collegeHooksType';


const fetchColleges = async (params: UseCollegesParams = {}) => {
    const { data } = await api.get<CollegesResponse>('/college', { params });
    return data;
};

export const useColleges = (params: UseCollegesParams = {}) => {
    const { data, isLoading, error } = useQuery({
        queryKey: ['colleges', params],
        queryFn: () => fetchColleges(params),
        placeholderData: (previousData) => previousData,
    });
    return { data, isLoading, error };
};
