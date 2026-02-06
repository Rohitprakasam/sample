import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import MemoryGame from '@/components/MemoryGame';
import CompletionModal from '@/components/CompletionModal';
import { isUnlocked, completeDay, isDayCompleted } from '@/lib/loveStorage';
import { ArrowLeft } from 'lucide-react';

const DayTwo = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [alreadyCompleted] = useState(() => isDayCompleted(2));

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isUnlocked()) {
      navigate('/');
      return;
    }
    // Must complete day 1 first
    if (!isDayCompleted(1)) {
      navigate('/dashboard');
    }
  }, [navigate]);

  // Audio Effect
  useEffect(() => {
    const audio = new Audio('/day2/Unnai-Paartha-Pinbu.mp3');
    audio.loop = true;
    audioRef.current = audio;

    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch(error => {
        console.log("Autoplay prevented:", error);
      });
    }

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const handleComplete = () => {
    completeDay(2);
    setShowModal(true);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingHearts />

      {/* Letter/envelope floating decoration */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl animate-float-letter"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 6}s`,
              opacity: 0.3,
            }}
          >
            💌
          </div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-lg">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Journey
          </Button>
          <Button variant="outline" size="sm" onClick={handleComplete} className="text-xs opacity-50 hover:opacity-100">
            Skip (Testing)
          </Button>
        </div>

        {/* Day Header */}
        <div className="text-center mb-8 space-y-2">
          <span className="text-5xl">💌</span>
          <h1 className="text-3xl font-serif text-foreground">Propose Day</h1>
          <p className="text-muted-foreground">
            Match the pairs to unlock a special message
          </p>
          {alreadyCompleted && (
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
              ✓ Already completed - play again for fun!
            </span>
          )}
        </div>

        {/* Memory Game */}
        <MemoryGame onComplete={handleComplete} />

        {/* Instructions */}
        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Flip cards to find matching pairs</p>
          <p className="mt-1">Find all matches to reveal the message 💕</p>
        </div>
      </div>

      {/* Completion Modal */}
      <CompletionModal
        isOpen={showModal}
        dayNumber={2}
        title="A Love Letter 💌"
        message="I didn’t need a ring to choose you. I chose you the moment you made me smile properly for the first time."
      />

      {/* Float animation for letters */}
      <style>{`
        @keyframes float-letter {
          0%, 100% {
            transform: translateY(0) rotate(-5deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        .animate-float-letter {
          animation: float-letter ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default DayTwo;