"use client";

import { useEffect, useRef, useState } from "react";

const TRACK_SRC = "/audio/machina.mp3";
const TRACK_TITLE = "Machina";
const DEFAULT_VOLUME = 0.35;

export default function MusicPlayer() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [volume, setVolume] = useState(DEFAULT_VOLUME);
    const [progress, setProgress] = useState(0);
    const [showVolume, setShowVolume] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = volume;
        audio.muted = isMuted;
    }, [volume, isMuted]);

    const togglePlay = async () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (!audio.paused) {
            audio.pause();
            return;
        }

        try {
            setError("");
            await audio.play();
        } catch {
            setIsPlaying(false);
            setError("Audio unavailable");
        }
    };

    const toggleMute = () => {
        setIsMuted((prev) => !prev);
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextVolume = Number(e.target.value);
        setVolume(nextVolume);
        if (nextVolume > 0 && isMuted) {
            setIsMuted(false);
        }
    };

    const handleTimeUpdate = () => {
        const audio = audioRef.current;
        if (!audio || !audio.duration || !Number.isFinite(audio.duration)) return;
        setProgress((audio.currentTime / audio.duration) * 100);
    };

    return (
        <div
            className="fixed bottom-6 left-4 z-40 flex items-center gap-2 font-sans"
            aria-label="Background music player"
        >
            <audio
                ref={audioRef}
                src={TRACK_SRC}
                loop
                preload="none"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onTimeUpdate={handleTimeUpdate}
                onError={() => {
                    setIsPlaying(false);
                    setError("Audio unavailable");
                }}
            />

            <div className="relative flex items-center gap-2.5 overflow-hidden rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] py-1.5 pl-1.5 pr-3 text-[var(--foreground)] shadow-lg backdrop-blur-md">
                <button
                    type="button"
                    onClick={() => void togglePlay()}
                    aria-label={isPlaying ? `Pause ${TRACK_TITLE}` : `Play ${TRACK_TITLE}`}
                    aria-pressed={isPlaying}
                    title={isPlaying ? `Pause ${TRACK_TITLE}` : `Play ${TRACK_TITLE}`}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-white transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                    {isPlaying ? (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <rect x="6" y="5" width="4" height="14" rx="1" />
                            <rect x="14" y="5" width="4" height="14" rx="1" />
                        </svg>
                    ) : (
                        <svg className="h-4 w-4 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
                        </svg>
                    )}
                </button>

                <div className="flex flex-col leading-none pr-1">
                    <span className="text-[11px] font-semibold tracking-wide uppercase">
                        {TRACK_TITLE}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5 text-[10px] opacity-70">
                        <span className="flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                            <span
                                className={`w-[2px] rounded-full bg-[var(--accent)] transition-all ${
                                    isPlaying ? "h-2.5 animate-pulse motion-reduce:animate-none" : "h-1"
                                }`}
                            />
                            <span
                                className={`w-[2px] rounded-full bg-[var(--accent)] transition-all [animation-delay:150ms] ${
                                    isPlaying ? "h-1.5 animate-pulse motion-reduce:animate-none" : "h-2"
                                }`}
                            />
                            <span
                                className={`w-[2px] rounded-full bg-[var(--accent)] transition-all [animation-delay:300ms] ${
                                    isPlaying ? "h-2 animate-pulse motion-reduce:animate-none" : "h-1"
                                }`}
                            />
                        </span>
                        {error ? (
                            <span role="alert" className="text-[var(--accent)]">
                                {error}
                            </span>
                        ) : (
                            <span>{isPlaying ? "Playing" : "Sound off"}</span>
                        )}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted || volume === 0 ? "Unmute music" : "Mute music"}
                    aria-pressed={isMuted || volume === 0}
                    title={isMuted || volume === 0 ? "Unmute" : "Mute"}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full opacity-80 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                    {isMuted || volume === 0 ? (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                            <line x1="22" y1="9" x2="16" y2="15" />
                            <line x1="16" y1="9" x2="22" y2="15" />
                        </svg>
                    ) : (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                        </svg>
                    )}
                </button>

                <button
                    type="button"
                    onClick={() => setShowVolume((prev) => !prev)}
                    aria-label={showVolume ? "Hide volume control" : "Show volume control"}
                    aria-expanded={showVolume}
                    title="Volume"
                    className="hidden h-7 w-7 shrink-0 items-center justify-center rounded-full opacity-75 transition-opacity hover:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:flex"
                >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="4" y1="21" x2="4" y2="14" />
                        <line x1="4" y1="10" x2="4" y2="3" />
                        <line x1="12" y1="21" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="12" y2="3" />
                        <line x1="20" y1="21" x2="20" y2="16" />
                        <line x1="20" y1="12" x2="20" y2="3" />
                        <line x1="1" y1="14" x2="7" y2="14" />
                        <line x1="9" y1="8" x2="15" y2="8" />
                        <line x1="17" y1="16" x2="23" y2="16" />
                    </svg>
                </button>

                <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-white/10"
                    aria-hidden="true"
                >
                    <div
                        className="h-full bg-[var(--accent)] transition-[width] duration-200"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {showVolume && (
                <div className="hidden items-center gap-2 rounded-full border border-[var(--glass-border)] bg-[var(--glass-bg)] px-3 py-2 text-[var(--foreground)] shadow-lg backdrop-blur-md sm:flex">
                    <input
                        type="range"
                        min={0}
                        max={1}
                        step={0.05}
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        aria-label="Music volume"
                        className="h-1 w-20 cursor-pointer accent-[var(--accent)]"
                    />
                    <span className="w-8 text-right text-[10px] tabular-nums opacity-75">
                        {Math.round((isMuted ? 0 : volume) * 100)}%
                    </span>
                </div>
            )}
        </div>
    );
}
