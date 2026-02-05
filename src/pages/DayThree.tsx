import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import DragMatchGame from '@/components/DragMatchGame';
import CompletionModal from '@/components/CompletionModal';
import { isUnlocked, completeDay, isDayCompleted } from '@/lib/loveStorage';
import { ArrowLeft } from 'lucide-react';

const DayThree = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [alreadyCompleted] = useState(() => isDayCompleted(3));

    useEffect(() => {
        if (!isUnlocked()) {
            navigate('/');
            return;
        }
        if (!isDayCompleted(2)) navigate('/dashboard');
    }, [navigate]);

    const handleComplete = () => {
        completeDay(3);
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">
            <FloatingHearts />

            {/* Chocolate Raining Effect */}
            <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 15 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute text-2xl animate-fall"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: '-20px',
                            animationDelay: `${Math.random() * 5}s`,
                            animationDuration: `${3 + Math.random() * 5}s`,
                        }}
                    >
                        🍫
                    </div>
                ))}
            </div>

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
                    <span className="text-5xl">🍫</span>
                    <h1 className="text-3xl font-serif text-foreground">Chocolate Day</h1>
                    <p className="text-muted-foreground">Match the sweets to the right feeling</p>
                    {alreadyCompleted && (
                        <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
                            ✓ Completed
                        </span>
                    )}
                </div>

                <DragMatchGame onComplete={handleComplete} />
            </div>

            <CompletionModal
                isOpen={showModal}
                dayNumber={3}
                title="Sweetest Love 🍫"
                message="Life with you is my favorite flavor. You make every bitter day sweet and every sweet day magical."
            />

            <style>{`
        @keyframes fall {
          0% { transform: translateY(-20px) rotate(0deg); }
          100% { transform: translateY(100vh) rotate(360deg); }
        }
        .animate-fall { animation: fall linear infinite; }
      `}</style>
        </div>
    );
};

export default DayThree;
