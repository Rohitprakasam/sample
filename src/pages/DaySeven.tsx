import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import { isUnlocked, completeDay, isDayCompleted, setValentineAnswer } from '@/lib/loveStorage';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAudio } from '@/components/AudioContext';
import confetti from 'canvas-confetti';

const DaySeven = () => {
    const navigate = useNavigate();
    const [noPos, setNoPos] = useState({ x: 0, y: 0 });
    const [accepted, setAccepted] = useState(false);
    const { playSFX } = useAudio();

    useEffect(() => {
        if (!isUnlocked()) {
            navigate('/');
            return;
        }
        // Must complete day 6 first
        if (!isDayCompleted(6)) {
            navigate('/dashboard');
        }
    }, [navigate]);

    const handleNoClick = (e: React.MouseEvent) => {
        // Run away!
        const x = Math.random() * 200 - 100;
        const y = Math.random() * 200 - 100;
        setNoPos({ x, y });
        playSFX('https://cdn.pixabay.com/download/audio/2022/03/10/audio_l_c8c6a0c5c3.mp3?filename=boing-6222.mp3'); // Sound effect if available
    };

    const handleNoHover = () => {
        const x = Math.random() * 300 - 150;
        const y = Math.random() * 300 - 150;
        setNoPos({ x, y });
    };

    const handleYes = () => {
        setAccepted(true);
        setValentineAnswer('yes');
        completeDay(7);

        // Confetti explosion
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
            confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
        }, 250);
    };

    if (accepted) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 overflow-hidden relative">
                <FloatingHearts />
                <div className="z-10 text-center space-y-6 animate-in fade-in zoom-in duration-1000">
                    <h1 className="text-6xl md:text-8xl">💖 YES! 💖</h1>
                    <p className="text-2xl text-muted-foreground font-serif">
                        You just made me the happiest person alive.
                    </p>
                    <p className="text-xl">
                        I love you forever.
                    </p>
                    <div className="pt-8">
                        <Button onClick={() => navigate('/dashboard')} variant="outline">
                            Revisit our Journey
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background relative overflow-hidden flex flex-col items-center justify-center">
            <FloatingHearts />

            <div className="fixed top-4 left-4 z-50 flex gap-4">
                <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className="gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back
                </Button>
                <Button variant="outline" size="sm" onClick={handleYes} className="text-xs opacity-50 hover:opacity-100">
                    Skip (Testing)
                </Button>
            </div>

            <div className="relative z-10 container mx-auto px-4 text-center max-w-2xl">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-8"
                >
                    <span className="text-8xl block animate-pulse">❤️</span>
                    <h1 className="text-4xl md:text-6xl font-serif text-foreground leading-tight">
                        Will you be my Valentine?
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        Now and forever?
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-8 pt-8 h-40">
                        <Button
                            size="lg"
                            className="text-xl px-12 py-8 bg-primary hover:bg-primary/90 hover:scale-110 transition-transform shadow-xl shadow-primary/20"
                            onClick={handleYes}
                        >
                            YES! 😍
                        </Button>

                        <motion.div
                            animate={{ x: noPos.x, y: noPos.y }}
                            transition={{ type: "spring", stiffness: 300, damping: 20 }}
                        >
                            <Button
                                variant="secondary"
                                size="lg"
                                className="text-xl px-8 py-8"
                                onMouseEnter={handleNoHover}
                                onClick={handleNoClick}
                            >
                                No 😢
                            </Button>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default DaySeven;
