import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";

const formatTime = (s) => {
  if (!s || Number.isNaN(s)) return "0:00";
  const mins = Math.floor(s / 60);
  const secs = Math.floor(s % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

/**
 * React port of player.html — expanding disc music player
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
    <div className="player-body">
      <div className="music-player">
        <div className={`spinning-disc ${playing ? "spinning" : ""}`}>
          <div className="star" style={{ top: "20%", left: "30%" }}></div>
          <div className="star" style={{ top: "30%", left: "70%" }}></div>
          <div className="star" style={{ top: "60%", left: "20%" }}></div>
          <div className="star" style={{ top: "40%", left: "80%" }}></div>
          <div className="star" style={{ top: "70%", left: "50%" }}></div>
          <div className="star" style={{ top: "15%", left: "60%" }}></div>
        </div>

        <div className="player-controls">
          <div className="player-info">
            <div className="track-info" style={{ paddingTop: "8px" }}>
              <p className="track-name">नमामि शमिशान्</p>
              <p className="artist-name">Religious India</p>
            </div>
            <div className="progress-container" onClick={seek}>
              <div className="progress-bar" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="time-display">
              <span className="current-time">{formatTime(current)}</span>
              <span className="total-time">{formatTime(duration)}</span>
            </div>
            {error && <div className="error-message">{error}</div>}
          </div>

          <button className="control-button play-btn" onClick={toggle} disabled={!ready} aria-label="Play/Pause">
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
