import { api } from './api';
import { ImageContent, ImageGenerationOptions } from '../types/content.types';

export const imageService = {
  generateFromTemplate: async (templateId: string, data: any) => {
    const response = await api.post<ImageContent>(`/image/template/${templateId}`, data);
    return response.data;
  },

  removeBackground: async (imageId: string) => {
    const response = await api.post(`/image/${imageId}/remove-background`);
    return response.data;
  },

  enhanceImage: async (imageId: string, enhancements: any) => {
    const response = await api.post(`/image/${imageId}/enhance`, enhancements);
    return response.data;
  },

  upscaleImage: async (imageId: string, factor: number) => {
    const response = await api.post(`/image/${imageId}/upscale`, { factor });
    return response.data;
  },

  generateMockup: async (productId: string, mockupType: string) => {
    const response = await api.post(`/image/mockup`, { productId, mockupType });
    return response.data;
  },
};