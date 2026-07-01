import React, { useState } from 'react';
import { useVideoEditor } from '../../../hooks/useVideoEditor';
import { Button } from '../../ui/button';
import { Card } from '../../ui/card';
import { Progress } from '../../ui/progress';
import { Upload, Play, Save, Share2, Wand2 } from 'lucide-react';

export const VideoEditor: React.FC = () => {
  const {
    videoClips,
    isGenerating,
    progress,
    generateVideo,
    addClip,
    exportVideo,
  } = useVideoEditor();

  const [selectedClips, setSelectedClips] = useState<File[]>([]);

  const handleFileUpload = (files: FileList) => {
    Array.from(files).forEach(file => addClip(file));
  };

  const handleGenerate = async () => {
    await generateVideo({
      clips: videoClips,
      duration: 15,
      format: 'reels',
      music: 'trending',
      captions: true,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Video Studio</h2>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleGenerate} disabled={isGenerating}>
            <Wand2 className="w-4 h-4 mr-2" />
            Generate AI Video
          </Button>
          <Button onClick={() => exportVideo()}>
            <Save className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button variant="outline">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <Card className="p-6 lg:col-span-1">
          <div
            className="border-2 border-dashed rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer"
            onDrop={(e) => {
              e.preventDefault();
              handleFileUpload(e.dataTransfer.files);
            }}
            onDragOver={(e) => e.preventDefault()}
          >
            <Upload className="w-12 h-12 mx-auto text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              Drop your product photos/videos here
            </p>
            <input
              type="file"
              className="hidden"
              accept="image/*,video/*"
              multiple
              onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
            />
          </div>

          {videoClips.length > 0 && (
            <div className="mt-4 space-y-2">
              <h4 className="font-semibold">Uploaded Clips</h4>
              {videoClips.map((clip, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                  <span className="text-sm truncate">{clip.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {/* Remove clip */}}
                  >
                    ×
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Preview Area */}
        <Card className="p-6 lg:col-span-2">
          <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
            {videoClips.length > 0 ? (
              <div className="text-center">
                <Play className="w-16 h-16 mx-auto text-primary" />
                <p className="mt-2 text-sm text-muted-foreground">
                  Preview ready to play
                </p>
              </div>
            ) : (
              <div className="text-center text-muted-foreground">
                <p>Upload clips to get started</p>
              </div>
            )}
          </div>

          {/* Progress */}
          {isGenerating && (
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span>Generating video...</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          )}
        </Card>
      </div>

      {/* Controls */}
      <Card className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="text-sm font-medium">Duration</label>
            <select className="w-full mt-1 p-2 border rounded">
              <option value="15">15 seconds</option>
              <option value="30">30 seconds</option>
              <option value="60">60 seconds</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Format</label>
            <select className="w-full mt-1 p-2 border rounded">
              <option value="reels">Instagram Reels</option>
              <option value="tiktok">TikTok</option>
              <option value="youtube">YouTube Shorts</option>
              <option value="square">Square (1:1)</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Music Mood</label>
            <select className="w-full mt-1 p-2 border rounded">
              <option value="trending">Trending</option>
              <option value="upbeat">Upbeat</option>
              <option value="calm">Calm</option>
              <option value="dramatic">Dramatic</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium">Voiceover</label>
            <select className="w-full mt-1 p-2 border rounded">
              <option value="none">None</option>
              <option value="english">English</option>
              <option value="spanish">Spanish</option>
              <option value="french">French</option>
            </select>
          </div>
        </div>
      </Card>
    </div>
  );
};