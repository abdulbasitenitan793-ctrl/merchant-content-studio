import { api } from './api';
import { VideoContent, VideoGenerationOptions } from '../types/content.types';

export const videoService = {
  generateVideo: async (options: VideoGenerationOptions) => {
    const response = await api.post<VideoContent>('/video/generate', options);
    return response.data;
  },

  uploadClips: async (files: File[]) => {
    const formData = new FormData();
    files.forEach(file => formData.append('clips', file));
    const response = await api.post('/video/upload-clips', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  addVoiceover: async (videoId: string, text: string, language: string) => {
    const response = await api.post(`/video/${videoId}/voiceover`, { text, language });
    return response.data;
  },

  addMusic: async (videoId: string, mood: string) => {
    const response = await api.post(`/video/${videoId}/music`, { mood });
    return response.data;
  },

  addCaptions: async (videoId: string) => {
    const response = await api.post(`/video/${videoId}/captions`);
    return response.data;
  },

  exportVideo: async (videoId: string, format: string) => {
    const response = await api.get(`/video/${videoId}/export`, { params: { format } });
    return response.data;
  },
};