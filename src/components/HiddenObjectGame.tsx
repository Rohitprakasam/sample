import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

interface HiddenObjectGameProps {
    onComplete: () => void;
}

const ITEMS_COUNT = 20;

const HiddenObjectGame = ({ onComplete }: HiddenObjectGameProps) => {
    const [items, setItems] = useState<{ id: number; x: number; y: number; isTarget: boolean }[]>([]);
    const [found, setFound] = useState(false);
    const [hint, setHint] = useState("");

    const initializeGame = () => {
        const newItems = [];
        for (let i = 0; i < ITEMS_COUNT; i++) {
            newItems.push({
                id: i,
                x: Math.random() * 80 + 10, // 10% to 90%
                y: Math.random() * 80 + 10,
                isTarget: i === 0, // First item is always target
            });
        }
        // Shuffle so target isn't always on top/bottom
        setItems(newItems.sort(() => Math.random() - 0.5));
        setFound(false);
        setHint("");
    };

    useState(() => {
        initializeGame();
    });

    const handleClick = (isTarget: boolean) => {
        if (found) return;

        if (isTarget) {
            setFound(true);
            setTimeout(onComplete, 1500);
        } else {
            setHint("Not this one... look for the one with the heart! ❤️");
            setTimeout(() => setHint(""), 2000);
        }
    };

    return (
        <div className="relative w-full aspect-square max-w-sm mx-auto bg-amber-50 rounded-xl border-4 border-amber-200 overflow-hidden shadow-inner">

            {/* Items */}
            {items.map((item) => (
                <motion.button
                    key={item.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => handleClick(item.isTarget)}
                    className={`absolute text-3xl transition-transform ${item.isTarget && found ? 'z-50 scale-150' : 'z-10'}`}
                    style={{ left: `${item.x}%`, top: `${item.y}%` }}
                >
                    {item.isTarget ? (found ? '💖' : '🧸') : '🐻'}
                    {item.isTarget && !found && (
                        <span className="absolute -top-1 -right-1 text-[10px] opacity-50">❤️</span>
                    )}
                </motion.button>
            ))}

            {/* Success Overlay */}
            {found && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50 animate-in fade-in">
                    <motion.div
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1.2 }}
                        className="text-6xl"
                    >
                        🧸❤️
                    </motion.div>
                </div>
            )}

            {/* Hint Toast */}
            {hint && (
                <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                    <span className="bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                        {hint}
                    </span>
                </div>
            )}

            {/* Controls */}
            <div className="absolute top-2 right-2">
                <Button size="icon" variant="ghost" className="h-8 w-8 bg-white/50 hover:bg-white" onClick={initializeGame}>
                    <RotateCcw className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
};

export default HiddenObjectGame;
