
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import FloatingHearts from '@/components/FloatingHearts';
import TypewriterText from '@/components/TypewriterText';
import { getRandomUnshownHint, setUnlocked } from '@/lib/loveStorage';
import { Heart, Lock, Volume2, VolumeX, Shuffle } from 'lucide-react';
import { useAudio } from '@/components/AudioContext';

const CHALLENGES = [
  {
    id: 1,
    question: "The date we became us 🌙",
    answers: ["14-02-2024", "14/02/2024", "Feb 14 2024"],
    placeholder: "dd-mm-yyyy"
  },
  {
    id: 2,
    question: "The number of the first gift I gave you 🎁",
    answers: ["7", "seven"],
    placeholder: "Number (digits only)"
  },
  {
    id: 3,
    question: "Our first movie together 🎬",
    answers: ["sitaramam", "sita ramam"],
    placeholder: "Movie Name"
  },
  {
    id: 4,
    question: "The place where we first went out together 📍",
    answers: ["phoenixmall", "phoenix mall"],
    placeholder: "Place Name"
  },
  {
    id: 5,
    question: "Our first dinner place 🍽️",
    answers: ["barbequenation", "barbeque nation", "bbq nation"],
    placeholder: "Restaurant Name"
  },
  {
    id: 6,
    question: "The word you texted me the most in the beginning 💬",
    answers: ["hey"],
    placeholder: "One word"
  },
  {
    id: 7,
    question: "The color I associate with you 🎨",
    answers: ["black"],
    placeholder: "Color Name"
  },
  {
    id: 8,
    question: "The time we usually talked the longest 🕰️",
    answers: ["11:30pm", "11:30 pm", "23:30"],
    placeholder: "e.g., 11:30PM"
  },
  {
    id: 9,
    question: "The nickname I secretly gave you 🫶",
    answers: ["mine"],
    placeholder: "Nickname"
  },
  {
    id: 10,
    question: "The moment I knew it was you.",
    answers: ["thatsmile", "that smile"],
    placeholder: "Two words (camelCase or space)"
  }
];

const SecretGate = () => {
  const [currentChallenge, setCurrentChallenge] = useState(CHALLENGES[0]);
  const [password, setPassword] = useState('');
  const [hint, setHint] = useState<string | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const navigate = useNavigate();
  const { playBGM, playSFX, isMuted, toggleMute } = useAudio();

  // Pick a random challenge on mount
  useEffect(() => {
    pickRandomChallenge();
  }, []);

  const pickRandomChallenge = () => {
    const randomIndex = Math.floor(Math.random() * CHALLENGES.length);
    setCurrentChallenge(CHALLENGES[randomIndex]);
    setPassword('');
    setHint(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Check answer (simple normalization: lowercase, trim)
    const normalizedInput = password.toLowerCase().trim().replace(/\s+/g, ''); // Remove all spaces for check? No, some might need spaces.
    // Actually, users input might vary. Let's try flexible matching.
    // For "SitaRamam", users might type "Sita Ramam".
    // Let's normalize by removing spaces for comparison if the answer key allows it.

    // Better strategy: Check against 'answers' array which can have variations.
    const isCorrect = currentChallenge.answers.some(ans => {
      const normAns = ans.toLowerCase().replace(/\s+/g, '');
      const normInput = password.toLowerCase().replace(/\s+/g, '');
      return normAns === normInput;
    });

    if (isCorrect) {
      setIsUnlocking(true);
      setUnlocked(true);
      playBGM();
      playSFX();
      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } else {
      setIsShaking(true);
      setHint(getRandomUnshownHint()); // Show a hint/tease
      pickRandomChallenge(); // Auto-rotate question on wrong answer
      playSFX();
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      <FloatingHearts />

      {/* Audio Control */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all text-primary"
      >
        {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
      </button>

      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />

      <Card
        className={`relative z-10 w-full max-w-md p-8 bg-card/80 backdrop-blur-xl border-primary/20 shadow-2xl shadow-primary/10 transition-all duration-300 ${isShaking ? 'animate-shake' : ''
          } ${isUnlocking ? 'scale-110 opacity-0' : ''}`}
      >
        <div className="text-center space-y-6">
          {/* Lock/Heart Icon */}
          <div className="flex justify-center">
            <div className={`w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center transition-all duration-500 ${isUnlocking ? 'bg-primary scale-125' : ''
              }`}>
              {isUnlocking ? (
                <Heart className="w-10 h-10 text-primary-foreground animate-pulse" fill="currentColor" />
              ) : (
                <Lock className="w-10 h-10 text-primary" />
              )}
            </div>
          </div>

          {/* Title & Question */}
          <div className="space-y-4">
            <h1 className="text-2xl font-serif text-foreground">
              A Secret Awaits
            </h1>
            <div className="min-h-[60px] flex flex-col justify-center">
              <p className="text-lg font-medium text-foreground/90 animate-in fade-in slide-in-from-bottom-2" key={currentChallenge.id}>
                {currentChallenge.question}
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={currentChallenge.placeholder}
                className="text-center bg-secondary/50 border-primary/30 focus:border-primary placeholder:text-muted-foreground/60"
                autoComplete="off"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
              disabled={isUnlocking}
            >
              {isUnlocking ? 'Opening your heart...' : 'Unlock My Heart ❤️'}
            </Button>
          </form>

          {/* Hint message (Error feedback) */}
          {hint && !isUnlocking && (
            <div className="mt-4 p-3 rounded-lg bg-secondary/30 border border-primary/20">
              <TypewriterText
                text={hint}
                speed={40}
                className="text-primary text-sm italic"
              />
            </div>
          )}
        </div>
      </Card>

      {/* Shake animation */}
      <style>{`
         @keyframes shake {
           0%, 100% { transform: translateX(0); }
           10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
           20%, 40%, 60%, 80% { transform: translateX(5px); }
         }
         .animate-shake {
           animation: shake 0.5s ease-in-out;
         }
       `}</style>
    </div>
  );
};

export default SecretGate;