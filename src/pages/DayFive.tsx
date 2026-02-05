import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import SequencePuzzle from '@/components/SequencePuzzle';
import CompletionModal from '@/components/CompletionModal';
import { isUnlocked, completeDay, isDayCompleted } from '@/lib/loveStorage';
import { ArrowLeft } from 'lucide-react';

const DayFive = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [alreadyCompleted] = useState(() => isDayCompleted(5));

    useEffect(() => {
        if (!isUnlocked()) {
            navigate('/');
            return;
        }
        if (!isDayCompleted(4)) navigate('/dashboard');
    }, [navigate]);

    const handleComplete = () => {
        completeDay(5);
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
                    <span className="text-5xl">💍</span>
                    <h1 className="text-3xl font-serif text-foreground">Promise Day</h1>
                    <p className="text-muted-foreground">Arrange these promises to unlock my heart</p>
                    {alreadyCompleted && (
                        <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                            ✓ Completed
                        </span>
                    )}
                </div>

                <SequencePuzzle onComplete={handleComplete} />
            </div>

            <CompletionModal
                isOpen={showModal}
                dayNumber={5}
                title="Forever Promise 💍"
                message="I don’t promise to be perfect, but I promise to be real. I promise to be yours, today and always."
            />
        </div>
    );
};

export default DayFive;
