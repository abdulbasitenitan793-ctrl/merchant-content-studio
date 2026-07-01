import { api } from './api';
import { Campaign, CampaignGenerationOptions } from '../types/campaign.types';

export const campaignService = {
  generateCampaign: async (options: CampaignGenerationOptions) => {
    const response = await api.post<Campaign>('/campaign/generate', options);
    return response.data;
  },

  getTrendingSuggestions: async () => {
    const response = await api.get('/campaign/trending');
    return response.data;
  },

  getSeasonalTemplates: async (season: string) => {
    const response = await api.get(`/campaign/seasonal/${season}`);
    return response.data;
  },

  saveCampaign: async (campaign: Campaign) => {
    const response = await api.post('/campaign/save', campaign);
    return response.data;
  },

  getCampaignHistory: async () => {
    const response = await api.get('/campaign/history');
    return response.data;
  },
};