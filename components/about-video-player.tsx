"use client";

import { useRef, useState } from "react";
import { Play, AlertCircle } from "lucide-react";

export default function AboutVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handlePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      setHasError(false);
      await video.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
    }
  };

  if (hasError) {
    return (
      <div className="w-full aspect-video rounded-lg bg-gray-100 border border-gray-200 flex flex-col items-center justify-center p-6 text-center text-gray-700">
        <AlertCircle className="w-10 h-10 text-[#f73e5d] mb-3" />
        <p className="font-semibold text-lg mb-1">Unable to load video</p>
        <p className="text-sm text-gray-500 mb-4">
          Please check your connection or try playing the video again.
        </p>
        <button
          type="button"
          onClick={() => {
            setHasError(false);
            setIsPlaying(false);
          }}
          className="bg-[#00418d] text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-[#042578] transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="relative rounded-lg overflow-hidden bg-black aspect-video">
      <video
        ref={videoRef}
        className="w-full h-full object-contain"
        controls={isPlaying}
        playsInline
        preload="metadata"
        poster="/images/aboutpage/about_video_thumbnail.jpg"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
      >
        <source src="/images/aboutpage/about_video.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {!isPlaying && (
        <button
          type="button"
          onClick={handlePlay}
          aria-label="Play video"
          className="absolute inset-0 flex items-center justify-center bg-black/15 hover:bg-black/25 transition-colors cursor-pointer group"
        >
          <span className="w-16 h-16 md:w-20 md:h-20 bg-[#00418d] rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <Play className="w-8 h-8 md:w-10 md:h-10 text-white ml-1 fill-white" />
          </span>
        </button>
      )}
    </div>
  );
}
