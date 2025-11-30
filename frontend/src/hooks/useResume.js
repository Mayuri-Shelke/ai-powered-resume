import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';

export function useUploadResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ file, jobDescription }) => {
      const formData = new FormData();
      formData.append('resume', file);
      if (jobDescription) {
        formData.append('jobDescription', jobDescription);
      }
      const { data } = await api.post('/resumes', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['resumes']);
    }
  });
}

export function useResumes() {
  return useQuery({
    queryKey: ['resumes'],
    queryFn: async () => {
      const { data } = await api.get('/resumes');
      return data;
    }
  });
}

export function useResume(id) {
  return useQuery({
    queryKey: ['resume', id],
    queryFn: async () => {
      const { data } = await api.get(`/resumes/${id}`);
      return data;
    },
    enabled: !!id
  });
}

export function useDeleteResume() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      await api.delete(`/resumes/${id}`);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['resumes']);
    }
  });
}

export function useJobMatches(resumeId, filters = {}) {
  return useQuery({
    queryKey: ['jobMatches', resumeId, filters],
    queryFn: async () => {
      const params = new URLSearchParams(filters);
      const { data } = await api.get(`/jobs/resume/${resumeId}?${params}`);
      return data;
    },
    enabled: !!resumeId
  });
}



