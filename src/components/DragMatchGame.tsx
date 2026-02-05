import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DragMatchGameProps {
    onComplete: () => void;
}

const ITEMS = [
    { id: 1, type: 'chocolate', content: '🍫', label: 'Dark Choco', matchId: 'wrap-1' },
    { id: 2, type: 'chocolate', content: '🍬', label: 'Sweet Candy', matchId: 'wrap-2' },
    { id: 3, type: 'chocolate', content: '🍩', label: 'Donut', matchId: 'wrap-3' },
    { id: 4, type: 'chocolate', content: '🍪', label: 'Cookie', matchId: 'wrap-4' },
];

const WRAPPERS = [
    { id: 'wrap-1', label: 'For Bittersweet Days', content: '🖤' },
    { id: 'wrap-2', label: 'For Sweet Moments', content: '💝' },
    { id: 'wrap-3', label: 'For "Holey" Love', content: '⭕' },
    { id: 'wrap-4', label: 'For Comfort', content: '🥛' },
];

const DragMatchGame = ({ onComplete }: DragMatchGameProps) => {
    const [matched, setMatched] = useState<string[]>([]);
    const [draggedItem, setDraggedItem] = useState<number | null>(null);

    const handleDragStart = (id: number) => setDraggedItem(id);

    const handleDrop = (wrapperId: string) => {
        if (!draggedItem) return;

        const item = ITEMS.find(i => i.id === draggedItem);
        if (item && item.matchId === wrapperId) {
            setMatched(prev => [...prev, wrapperId]);
        }
        setDraggedItem(null);
    };

    useEffect(() => {
        if (matched.length === ITEMS.length) {
            setTimeout(onComplete, 1000);
        }
    }, [matched, onComplete]);

    const resetGame = () => setMatched([]);

    return (
        <div className="space-y-8 flex flex-col items-center">
            {/* Draggables */}
            <div className="flex gap-4 flex-wrap justify-center min-h-[80px]">
                <AnimatePresence>
                    {ITEMS.map((item) => {
                        if (matched.includes(item.matchId)) return null;
                        return (
                            <motion.div
                                key={item.id}
                                draggable
                                onDragStart={() => handleDragStart(item.id)}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0, rotate: 180 }}
                                whileHover={{ scale: 1.1, cursor: 'grab' }}
                                whileDrag={{ scale: 1.2, cursor: 'grabbing' }}
                                className="w-16 h-16 bg-card border-2 border-primary/20 rounded-full flex items-center justify-center text-3xl shadow-lg"
                            >
                                {item.content}
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Targets */}
            <div className="grid grid-cols-2 gap-4 w-full max-w-sm">
                {WRAPPERS.map((wrapper) => (
                    <div
                        key={wrapper.id}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(wrapper.id)}
                        className={`p-4 rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center text-center gap-2 ${matched.includes(wrapper.id)
                                ? 'bg-primary/20 border-primary scale-105'
                                : 'bg-secondary/30 border-primary/30'
                            }`}
                    >
                        <div className="text-2xl">{matched.includes(wrapper.id) ? '✨' : wrapper.content}</div>
                        <div className="text-xs font-medium text-muted-foreground">{wrapper.label}</div>
                    </div>
                ))}
            </div>

            {/* Reset */}
            <Button variant="ghost" size="sm" onClick={resetGame} className="gap-2">
                <RotateCcw className="w-4 h-4" /> Reset
            </Button>
        </div>
    );
};

export default DragMatchGame;
