import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { createAuthSlice, AuthSlice } from './slices/authSlice';
import { createEditorSlice, EditorSlice } from './slices/editorSlice';
import { createCampaignSlice, CampaignSlice } from './slices/campaignSlice';
import { createUISlice, UISlice } from './slices/uiSlice';

type StoreState = AuthSlice & EditorSlice & CampaignSlice & UISlice;

export const useStore = create<StoreState>()(
  devtools(
    persist(
      (...args) => ({
        ...createAuthSlice(...args),
        ...createEditorSlice(...args),
        ...createCampaignSlice(...args),
        ...createUISlice(...args),
      }),
      { name: 'merchant-content-studio' }
    )
  )
);