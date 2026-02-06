import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import FloatingHearts from '@/components/FloatingHearts';
import SlidingPuzzle from '@/components/SlidingPuzzle';
import CompletionModal from '@/components/CompletionModal';
import ImageCarousel from '@/components/ImageCarousel';
import { isUnlocked, completeDay, isDayCompleted } from '@/lib/loveStorage';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { use3DTilt } from '@/hooks/use3DTilt';

// Placeholder image - replace with your couple photo
const PUZZLE_IMAGE = '/day1_carousel/day1_puzzle.jpeg';

// Carousel Images & Audio
const CAROUSEL_IMAGES = [
  '/day1_carousel/replace/photo.jpg',
  '/day1_carousel/replace/photo1.jpg',
  '/day1_carousel/replace/photo2.jpg',
  '/day1_carousel/replace/photo3.avif',
  '/day1_carousel/replace/photo4.jpg'
];

// NOTE: User provided a SoundCloud link. 
// Browsers CANNOT play SoundCloud pages as direct audio sources.
// This is a placeholder MP3. The user MUST replace this with a direct link to the song or a local file.
const HOVER_AUDIO = '/mankatha_bgm.mp3';

const DayOne = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [alreadyCompleted] = useState(() => isDayCompleted(1));
  const [showCarousel, setShowCarousel] = useState(() => isDayCompleted(1)); // Show immediately if already done
  const { rotateX, rotateY, handleMouseMove, handleMouseLeave } = use3DTilt(10);

  const puzzleAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!isUnlocked()) {
      navigate('/');
    }
  }, [navigate]);

  // Handle Puzzle Audio
  useEffect(() => {
    // Only play if NOT showing carousel (i.e., puzzle mode)
    if (!showCarousel) {
      const audio = new Audio('/day1_bgm.mp3');
      audio.loop = true;
      puzzleAudioRef.current = audio;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log("Puzzle audio autoplay prevented:", error);
        });
      }

      return () => {
        if (audio) {
          audio.pause();
          audio.currentTime = 0;
        }
      };
    } else {
      // If switching to carousel, ensure puzzle audio stops
      if (puzzleAudioRef.current) {
        puzzleAudioRef.current.pause();
        puzzleAudioRef.current = null;
      }
    }
  }, [showCarousel]);

  const handleComplete = () => {
    completeDay(1);
    setShowModal(true);
    // Show victory modal for 3 seconds, then close it and reveal the album
    setTimeout(() => {
      setShowModal(false);
      setShowCarousel(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <FloatingHearts />

      {/* Rose petals background effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-2xl animate-fall"
            style={{
              left: `${Math.random() * 100}%`,
              top: '-20px',
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${10 + Math.random() * 10}s`,
            }}
          >
            🌹
          </div>
        ))}
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-2xl">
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
          {!showCarousel && (
            <Button variant="outline" size="sm" onClick={handleComplete} className="text-xs opacity-50 hover:opacity-100">
              Skip (Testing)
            </Button>
          )}
        </div>

        {/* Day Header */}
        <div className="text-center mb-8 space-y-2">
          <span className="text-5xl">🌹</span>
          <h1 className="text-3xl font-serif text-foreground">Rose Day</h1>
          <div className="min-h-[24px]">
            <p className="text-muted-foreground animate-pulse">
              {showCarousel ? "Our beautiful memories..." : "Solve the puzzle to reveal our first memory together"}
            </p>
          </div>
          {alreadyCompleted && !showCarousel && (
            <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
              ✓ Already completed - play again for fun!
            </span>
          )}
        </div>

        {/* Puzzle OR Carousel */}
        <div className="min-h-[400px] flex items-center justify-center">
          {showCarousel ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full flex flex-col items-center"
            >
              <ImageCarousel images={CAROUSEL_IMAGES} audioUrl={HOVER_AUDIO} />

              <div className="text-center mt-6 space-y-4">
                <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                  <span className="animate-pulse">🎵</span> Playing your song...
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowCarousel(false)}
                  className="opacity-50 hover:opacity-100 transition-opacity gap-2"
                >
                  <ArrowLeft className="w-4 h-4" /> Replay Puzzle
                </Button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              style={{ rotateX, rotateY, perspective: 1000 }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="w-full max-w-md transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/30 rounded-lg"
            >
              {/* Increased size prop to default or just let CSS handle it via w-full */}
              <SlidingPuzzle
                imageUrl={PUZZLE_IMAGE}
                size={3}
                onComplete={handleComplete}
              />
            </motion.div>
          )}
        </div>

        {/* Instructions */}
        {!showCarousel && (
          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Click tiles next to the empty space to move them</p>
            <p className="mt-1">Arrange the pieces to complete the picture 💕</p>
            <p className="text-xs opacity-50 mt-2">(Don't forget to use the 'Help' button if you get stuck!)</p>
          </div>
        )}
      </div>

      {/* Completion Modal */}
      <CompletionModal
        isOpen={showModal}
        dayNumber={1}
        title="Our First Rose 🌹"
        message="Like this rose, our love blooms more beautiful each day. You are my garden of happiness."
        imageUrl={PUZZLE_IMAGE}
      />

      {/* Fall animation */}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
      `}</style>
    </div>
  );
};

export default DayOne;