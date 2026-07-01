import { useState } from 'react';
import { useStore } from '../store/store';
import { videoService } from '../services/video.service';
import { VideoGenerationOptions } from '../types/content.types';

export const useVideoEditor = () => {
  const {
    videoClips,
    isGeneratingVideo,
    videoGenerationProgress,
    addVideoClip,
    removeVideoClip,
    setIsGeneratingVideo,
    setVideoGenerationProgress,
    resetEditor,
  } = useStore();

  const [error, setError] = useState<string | null>(null);

  const generateVideo = async (options: VideoGenerationOptions) => {
    try {
      setError(null);
      setIsGeneratingVideo(true);
      setVideoGenerationProgress(0);

      // Upload clips first
      const uploadResponse = await videoService.uploadClips(videoClips);
      setVideoGenerationProgress(30);

      // Generate video
      const video = await videoService.generateVideo({
        ...options,
        clips: uploadResponse.clipIds,
      });
      setVideoGenerationProgress(70);

      // Add voiceover if specified
      if (options.voiceover) {
        await videoService.addVoiceover(video.id, options.voiceover.text, options.voiceover.language);
      }

      // Add music
      if (options.music) {
        await videoService.addMusic(video.id, options.music);
      }

      // Add captions
      if (options.captions) {
        await videoService.addCaptions(video.id);
      }

      setVideoGenerationProgress(100);
      return video;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate video');
      throw err;
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  const exportVideo = async (format: string = 'mp4') => {
    try {
      // Get current video from state
      const currentVideo = useStore.getState().currentVideo;
      if (!currentVideo) throw new Error('No video to export');

      const result = await videoService.exportVideo(currentVideo.id, format);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export video');
      throw err;
    }
  };

  return {
    videoClips,
    isGeneratingVideo,
    progress: videoGenerationProgress,
    error,
    addClip: addVideoClip,
    removeClip: removeVideoClip,
    generateVideo,
    exportVideo,
    reset: resetEditor,
  };
};