import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = ref.current;
    if (!video) return;
    if (!preference.matches) void video.play().catch(() => setPlaying(false));
    const stopForPreference = () => {
      if (preference.matches) video.pause();
    };
    preference.addEventListener("change", stopForPreference);
    return () => preference.removeEventListener("change", stopForPreference);
  }, []);

  return (
    <>
      {!failed && (
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          data-testid="hero-video"
          className="absolute inset-0 -z-20 size-full object-cover"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setFailed(true);
            setPlaying(false);
          }}
        />
      )}
      <div className="absolute top-5 right-5 flex items-center gap-3 sm:right-8">
        <span className="rounded-full bg-primary/60 px-3 py-2 text-[10px] font-medium tracking-wide text-primary-foreground backdrop-blur-sm sm:text-xs">
          Video minh họa AI
        </span>
        {!failed && (
          <button
            type="button"
            aria-label={playing ? "Tạm dừng video nền" : "Phát video nền"}
            onClick={() => {
              const video = ref.current;
              if (!video) return;
              if (video.paused) void video.play().catch(() => setPlaying(false));
              else video.pause();
            }}
            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/30 bg-primary/60 text-primary-foreground backdrop-blur-sm transition-colors hover:bg-primary"
          >
            {playing ? (
              <Pause className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </>
  );
}
