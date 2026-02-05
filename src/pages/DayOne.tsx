 import { useState, useEffect } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { Button } from '@/components/ui/button';
 import FloatingHearts from '@/components/FloatingHearts';
 import SlidingPuzzle from '@/components/SlidingPuzzle';
 import CompletionModal from '@/components/CompletionModal';
 import { isUnlocked, completeDay, isDayCompleted } from '@/lib/loveStorage';
 import { ArrowLeft } from 'lucide-react';
 
 // Placeholder image - replace with your couple photo
 const PUZZLE_IMAGE = 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=600&h=600&fit=crop';
 
 const DayOne = () => {
   const navigate = useNavigate();
   const [showModal, setShowModal] = useState(false);
   const [alreadyCompleted] = useState(() => isDayCompleted(1));
 
   useEffect(() => {
     if (!isUnlocked()) {
       navigate('/');
     }
   }, [navigate]);
 
   const handleComplete = () => {
     completeDay(1);
     setShowModal(true);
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
       
       <div className="relative z-10 container mx-auto px-4 py-8 max-w-lg">
         {/* Header */}
         <div className="mb-8">
           <Button
             variant="ghost"
             size="sm"
             onClick={() => navigate('/dashboard')}
             className="gap-2 text-muted-foreground hover:text-foreground"
           >
             <ArrowLeft className="w-4 h-4" />
             Back to Journey
           </Button>
         </div>
         
         {/* Day Header */}
         <div className="text-center mb-8 space-y-2">
           <span className="text-5xl">🌹</span>
           <h1 className="text-3xl font-serif text-foreground">Rose Day</h1>
           <p className="text-muted-foreground">
             Solve the puzzle to reveal our first memory together
           </p>
           {alreadyCompleted && (
             <span className="inline-block px-3 py-1 bg-primary/20 text-primary text-sm rounded-full">
               ✓ Already completed - play again for fun!
             </span>
           )}
         </div>
         
         {/* Puzzle */}
         <SlidingPuzzle 
           imageUrl={PUZZLE_IMAGE}
           size={3}
           onComplete={handleComplete}
         />
         
         {/* Instructions */}
         <div className="mt-6 text-center text-sm text-muted-foreground">
           <p>Click tiles next to the empty space to move them</p>
           <p className="mt-1">Arrange the pieces to complete the picture 💕</p>
         </div>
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