import React, { createContext, useContext, useState, useRef, useEffect } from 'react';

// Placeholder audio URLs - REPLACE THESE with real files!
const DEFAULT_BGM = "https://cdn.pixabay.com/download/audio/2022/02/07/audio_18220158c5.mp3?filename=piano-moment-9835.mp3";
const CLICK_SFX = "https://cdn.pixabay.com/download/audio/2022/03/15/audio_18c575d8d0.mp3?filename=bubble-pop-28367.mp3";

type AudioContextType = {
    isMuted: boolean;
    toggleMute: () => void;
    playBGM: (url?: string) => void;
    pauseBGM: () => void;
    playSFX: (url?: string) => void;
    isPlaying: boolean;
};

const AudioContext = createContext<AudioContextType | null>(null);

export const AudioProvider = ({ children }: { children: React.ReactNode }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const bgmRef = useRef<HTMLAudioElement | null>(null);
    const sfxRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Initialize audio elements
        bgmRef.current = new Audio(DEFAULT_BGM);
        bgmRef.current.loop = true;
        bgmRef.current.volume = 0.4;

        sfxRef.current = new Audio(CLICK_SFX);
        sfxRef.current.volume = 0.6;

        return () => {
            bgmRef.current?.pause();
            bgmRef.current = null;
            sfxRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (bgmRef.current) {
            bgmRef.current.muted = isMuted;
        }
    }, [isMuted]);

    const toggleMute = () => setIsMuted(prev => !prev);

    const playBGM = (url?: string) => {
        if (!bgmRef.current) return;

        if (url && bgmRef.current.src !== url) {
            bgmRef.current.src = url;
        }

        bgmRef.current.play().then(() => {
            setIsPlaying(true);
        }).catch(err => {
            console.log("Audio autoplay failed (expected until user interaction):", err);
        });
    };

    const pauseBGM = () => {
        bgmRef.current?.pause();
        setIsPlaying(false);
    };

    const playSFX = (url?: string) => {
        if (isMuted) return;

        const sound = sfxRef.current;
        if (sound) {
            if (url) sound.src = url;
            sound.currentTime = 0;
            sound.play().catch(() => { });
        }
    };

    return (
        <AudioContext.Provider value={{ isMuted, toggleMute, playBGM, pauseBGM, playSFX, isPlaying }}>
            {children}
        </AudioContext.Provider>
    );
};

export const useAudio = () => {
    const context = useContext(AudioContext);
    if (!context) throw new Error("useAudio must be used within an AudioProvider");
    return context;
};
