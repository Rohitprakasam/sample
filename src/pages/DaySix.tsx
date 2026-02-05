import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import JigsawPuzzle from '@/components/JigsawPuzzle';
import CompletionModal from '@/components/CompletionModal';
import { isUnlocked, completeDay, isDayCompleted } from '@/lib/loveStorage';
import { ArrowLeft } from 'lucide-react';

// Placeholder hug image
const HUG_IMAGE = 'https://images.unsplash.com/photo-1516585427167-9f4af9627e6c?w=600&h=600&fit=crop';

const DaySix = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [alreadyCompleted] = useState(() => isDayCompleted(6));

    useEffect(() => {
        if (!isUnlocked()) {
            navigate('/');
            return;
        }
        if (!isDayCompleted(5)) navigate('/dashboard');
    }, [navigate]);

    const handleComplete = () => {
        completeDay(6);
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            <FloatingHearts />

            <div className="relative z-10 container mx-auto px-4 py-8 max-w-lg">
                <div className="mb-8 flex justify-between items-center">
                    <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')} className="gap-2">
                        <ArrowLeft className="w-4 h-4" /> Back to Journey
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleComplete} className="text-xs opacity-50 hover:opacity-100">
                        Skip (Testing)
                    </Button>
                </div>

                <div className="text-center mb-8 space-y-2">
                    <span className="text-5xl">🤗</span>
                    <h1 className="text-3xl font-serif text-foreground">Hug Day</h1>
                    <p className="text-muted-foreground">Complete the puzzle to see my favorite place</p>
                    {alreadyCompleted && (
                        <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                            ✓ Completed
                        </span>
                    )}
                </div>

                <JigsawPuzzle imageUrl={HUG_IMAGE} onComplete={handleComplete} />
            </div>

            <CompletionModal
                isOpen={showModal}
                dayNumber={6}
                title="Warm Embrace 🤗"
                message="This is how safe I feel with you. In your arms is the only place I want to be."
                imageUrl={HUG_IMAGE}
            />
        </div>
    );
};

export default DaySix;
