import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";

const formatTime = (s) => {
  if (!s || Number.isNaN(s)) return "0:00";
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

/**
 * React port of player.html, expanding disc music player
 * that plays the bundled vibeAsset.mp3.
 */
export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const audio = new Audio(asset("vibeAsset.mp3"));
    audioRef.current = audio;

    const onMeta = () => {
      setDuration(audio.duration);
      setReady(true);
    };
    const onTime = () => {
      setCurrent(audio.currentTime);
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    };
    const onEnd = () => setPlaying(false);

    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnd);

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnd);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {
          setError("Playback blocked. Tap again or allow autoplay.");
          setTimeout(() => setError(""), 3000);
        });
    }
  };

  const seek = (e) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
  };

  return (
    <div className="flex h-full items-center justify-center font-sans">
      <div className="group/music relative w-[180px] transition-all duration-300 hover:w-[280px]">
        <div className={`relative z-[2] mx-auto mb-0 size-[120px] overflow-hidden rounded-full bg-black shadow-[0_4px_15px_rgba(0,0,0,0.5)] transition-all duration-300 after:absolute after:left-1/2 after:top-1/2 after:z-[3] after:size-[20px] after:-translate-x-1/2 after:-translate-y-1/2 after:rounded-full after:bg-white after:shadow-[0_0_0_4px_rgba(150,150,150,0.5)] ${playing ? "animate-[rotate_6s_linear_infinite]" : ""}`}>
          <div className="absolute left-[30%] top-[20%] size-[2px] rounded-full bg-white"></div>
          <div className="absolute left-[70%] top-[30%] size-[2px] rounded-full bg-white"></div>
          <div className="absolute left-[20%] top-[60%] size-[2px] rounded-full bg-white"></div>
          <div className="absolute left-[80%] top-[40%] size-[2px] rounded-full bg-white"></div>
          <div className="absolute left-1/2 top-[70%] size-[2px] rounded-full bg-white"></div>
          <div className="absolute left-[60%] top-[15%] size-[2px] rounded-full bg-white"></div>
        </div>

        <div className="relative z-[1] -mt-[25px] flex items-center justify-center rounded-[20px] bg-white px-[20px] py-[12px] shadow-[0_4px_15px_rgba(0,0,0,0.2)] transition-all duration-300 group-hover/music:pt-[20px]">
          <div className="max-h-0 w-full overflow-hidden opacity-0 transition-all duration-300 group-hover/music:mb-[10px] group-hover/music:max-h-[100px] group-hover/music:opacity-100">
            <div className="mb-[10px] pt-[8px] text-center">
              <p className="m-0 text-[14px] font-bold">नमामि शमिशान्</p>
              <p className="m-0 text-[12px] text-[#666]">Religious India</p>
            </div>
            <div className="mb-[5px] h-[6px] w-full cursor-pointer overflow-hidden rounded-[3px] bg-[#e0e0e0]" onClick={seek}>
              <div className="h-full rounded-[3px] bg-gradient-to-r from-purple-700 to-purple-400 transition-[width] duration-100" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="flex justify-between text-[10px] text-[#666]">
              <span>{formatTime(current)}</span>
              <span>{formatTime(duration)}</span>
            </div>
            {error && <div className="mt-[5px] text-center text-[12px] text-[#ff4444]">{error}</div>}
          </div>

          <button className="flex size-[30px] shrink-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-[#333] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-50" onClick={toggle} disabled={!ready} aria-label="Play/Pause">
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="6" y="4" width="4" height="16"></rect>
                <rect x="14" y="4" width="4" height="16"></rect>
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 5L19 12L8 19V5Z"></path>
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
