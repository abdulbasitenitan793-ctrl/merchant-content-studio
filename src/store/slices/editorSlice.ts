import { StateCreator } from 'zustand';
import { VideoContent, ImageContent } from '../../types/content.types';

export interface EditorSlice {
  // Video Editor State
  currentVideo: VideoContent | null;
  videoClips: File[];
  videoTimeline: any[];
  isGeneratingVideo: boolean;
  videoGenerationProgress: number;

  // Image Editor State
  currentImage: ImageContent | null;
  uploadedImages: File[];
  selectedTemplate: string | null;
  imageFilters: any;

  // Actions
  setCurrentVideo: (video: VideoContent | null) => void;
  addVideoClip: (clip: File) => void;
  removeVideoClip: (index: number) => void;
  updateVideoTimeline: (timeline: any[]) => void;
  setVideoGenerationProgress: (progress: number) => void;
  setIsGeneratingVideo: (isGenerating: boolean) => void;

  setCurrentImage: (image: ImageContent | null) => void;
  addUploadedImage: (image: File) => void;
  removeUploadedImage: (index: number) => void;
  setSelectedTemplate: (templateId: string | null) => void;
  updateImageFilters: (filters: any) => void;

  resetEditor: () => void;
}

export const createEditorSlice: StateCreator<EditorSlice> = (set) => ({
  currentVideo: null,
  videoClips: [],
  videoTimeline: [],
  isGeneratingVideo: false,
  videoGenerationProgress: 0,

  currentImage: null,
  uploadedImages: [],
  selectedTemplate: null,
  imageFilters: {},

  setCurrentVideo: (video) => set({ currentVideo: video }),
  addVideoClip: (clip) => set((state) => ({
    videoClips: [...state.videoClips, clip]
  })),
  removeVideoClip: (index) => set((state) => ({
    videoClips: state.videoClips.filter((_, i) => i !== index)
  })),
  updateVideoTimeline: (timeline) => set({ videoTimeline: timeline }),
  setVideoGenerationProgress: (progress) => set({ videoGenerationProgress: progress }),
  setIsGeneratingVideo: (isGenerating) => set({ isGeneratingVideo: isGenerating }),

  setCurrentImage: (image) => set({ currentImage: image }),
  addUploadedImage: (image) => set((state) => ({
    uploadedImages: [...state.uploadedImages, image]
  })),
  removeUploadedImage: (index) => set((state) => ({
    uploadedImages: state.uploadedImages.filter((_, i) => i !== index)
  })),
  setSelectedTemplate: (templateId) => set({ selectedTemplate: templateId }),
  updateImageFilters: (filters) => set({ imageFilters: filters }),

  resetEditor: () => set({
    currentVideo: null,
    videoClips: [],
    videoTimeline: [],
    isGeneratingVideo: false,
    videoGenerationProgress: 0,
    currentImage: null,
    uploadedImages: [],
    selectedTemplate: null,
    imageFilters: {},
  }),
});