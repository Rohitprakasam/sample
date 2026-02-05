import { useState, useEffect } from 'react';
import { Reorder, useDragControls } from 'framer-motion';
import { GripVertical } from 'lucide-react';

interface SequencePuzzleProps {
    onComplete: () => void;
}

const PROMISES = [
    { id: 'p1', text: "I'll always listen", order: 1 },
    { id: 'p2', text: "I'll support your dreams", order: 2 },
    { id: 'p3', text: "I'll be your best friend", order: 3 },
    { id: 'p4', text: "I'll respect you", order: 4 },
    { id: 'p5', text: "I'll love you forever", order: 5 },
];

const SequencePuzzle = ({ onComplete }: SequencePuzzleProps) => {
    const [items, setItems] = useState(PROMISES);
    const [isCorrect, setIsCorrect] = useState(false);

    // Shuffle on mount
    useEffect(() => {
        setItems([...PROMISES].sort(() => Math.random() - 0.5));
    }, []);

    const handleReorder = (newOrder: typeof PROMISES) => {
        setItems(newOrder);

        // Check if order matches 1,2,3,4,5
        // Note: Actually, any order where "Love you forever" is last feels right, 
        // or we can just say "Sequence doesn't matter, it's the thought" 
        // BUT the user asked for a "Sequence Puzzle". 
        // Let's enforce the order defined in PROMISES for the game mechanic.

        const isSorted = newOrder.every((item, index) => item.order === index + 1);

        if (isSorted) {
            setIsCorrect(true);
            setTimeout(onComplete, 1000);
        }
    };

    return (
        <div className="max-w-sm mx-auto space-y-4">
            <div className="text-center text-sm text-muted-foreground mb-4">
                Drag to arrange the promises in order (1-5)
            </div>

            <Reorder.Group axis="y" values={items} onReorder={handleReorder} className="space-y-2">
                {items.map((item) => (
                    <Reorder.Item
                        key={item.id}
                        value={item}
                        className={`p-4 rounded-lg border flex items-center gap-3 cursor-grab active:cursor-grabbing bg-card ${isCorrect ? 'border-primary bg-primary/10' : 'border-border'
                            }`}
                    >
                        <GripVertical className="text-muted-foreground w-5 h-5" />
                        <span className="font-medium">{item.text}</span>
                    </Reorder.Item>
                ))}
            </Reorder.Group>

            {isCorrect && (
                <div className="text-center animate-bounce text-xl text-primary font-bold">
                    Perfect Promise! 💍
                </div>
            )}
        </div>
    );
};

export default SequencePuzzle;
