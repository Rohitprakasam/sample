import React, { useRef, useState, useEffect } from 'react';

interface ImageCarouselProps {
    images: string[];
    audioUrl?: string;
}

const ImageCarousel = ({ images, audioUrl }: ImageCarouselProps) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Duplicate images to create seamless infinite scroll effect
    const displayImages = [...images, ...images, ...images]; // Triple to ensure smooth loop even on wide screens

    // Initialize audio and autoplay on mount
    useEffect(() => {
        if (audioUrl) {
            audioRef.current = new Audio(audioUrl);
            audioRef.current.loop = true;

            // Attempt to play immediately
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Autoplay prevented:", error);
                });
            }
        }
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, [audioUrl]);

    return (
        <div className="w-full flex flex-col items-center gap-4 overflow-hidden">

            {/* Horizontal Scroll Track */}
            <div
                className="track-wrapper w-full max-w-4xl mx-auto overflow-hidden relative fade-mask"
            >
                <div className="track-container flex w-max animate-marquee hover:pause">
                    <ul className="track flex gap-4 py-8 px-4 list-none m-0">
                        {displayImages.map((src, index) => (
                            <li key={index} className="track__item flex-shrink-0 h-[300px] aspect-square rounded-xl overflow-hidden shadow-lg transition-transform hover:scale-105 border-4 border-white/20">
                                <img src={src} alt={`Memory`} className="w-full h-full object-cover" />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <style>{`
              .fade-mask {
                 -webkit-mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
                 mask-image: linear-gradient(90deg, transparent, black 10%, black 90%, transparent);
              }
              
              @keyframes marquee {
                 0% { transform: translateX(0); }
                 100% { transform: translateX(-33.33%); } /* Move by 1/3 since we triplicated the array */
              }

              .animate-marquee {
                 animation: marquee 20s linear infinite;
              }

              .pause {
                 animation-play-state: paused;
              }
           `}</style>
        </div>
    );
};

export default ImageCarousel;
