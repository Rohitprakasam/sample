 import { useState, useEffect } from 'react';
 import { Button } from '@/components/ui/button';
 import { Shuffle } from 'lucide-react';
 
 interface Card {
   id: number;
   pairId: number;
   emoji: string;
   isFlipped: boolean;
   isMatched: boolean;
 }
 
 interface MemoryGameProps {
   onComplete: () => void;
 }
 
 const cardPairs = [
   { emoji: '💕', label: 'Love' },
   { emoji: '💌', label: 'Letter' },
   { emoji: '🌹', label: 'Rose' },
   { emoji: '💍', label: 'Ring' },
   { emoji: '🥂', label: 'Cheers' },
   { emoji: '🌙', label: 'Moon' },
 ];
 
 const MemoryGame = ({ onComplete }: MemoryGameProps) => {
   const [cards, setCards] = useState<Card[]>([]);
   const [flippedCards, setFlippedCards] = useState<number[]>([]);
   const [moves, setMoves] = useState(0);
   const [isChecking, setIsChecking] = useState(false);
   const [isComplete, setIsComplete] = useState(false);
 
   const initializeGame = () => {
     const gameCards: Card[] = [];
     cardPairs.forEach((pair, index) => {
       // Create two cards for each pair
       gameCards.push(
         { id: index * 2, pairId: index, emoji: pair.emoji, isFlipped: false, isMatched: false },
         { id: index * 2 + 1, pairId: index, emoji: pair.emoji, isFlipped: false, isMatched: false }
       );
     });
     
     // Shuffle cards
     const shuffled = gameCards.sort(() => Math.random() - 0.5);
     setCards(shuffled);
     setFlippedCards([]);
     setMoves(0);
     setIsComplete(false);
   };
 
   useEffect(() => {
     initializeGame();
   }, []);
 
   const handleCardClick = (cardId: number) => {
     if (isChecking || isComplete) return;
     
     const card = cards.find(c => c.id === cardId);
     if (!card || card.isFlipped || card.isMatched) return;
     if (flippedCards.length >= 2) return;
     
     // Flip the card
     setCards(prev => prev.map(c => 
       c.id === cardId ? { ...c, isFlipped: true } : c
     ));
     
     const newFlipped = [...flippedCards, cardId];
     setFlippedCards(newFlipped);
     
     // Check for match if two cards are flipped
     if (newFlipped.length === 2) {
       setMoves(m => m + 1);
       setIsChecking(true);
       
       const [firstId, secondId] = newFlipped;
       const firstCard = cards.find(c => c.id === firstId);
       const secondCard = cards.find(c => c.id === secondId);
       
       if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
         // Match found!
         setTimeout(() => {
           setCards(prev => prev.map(c => 
             c.pairId === firstCard.pairId ? { ...c, isMatched: true } : c
           ));
           setFlippedCards([]);
           setIsChecking(false);
           
           // Check if game is complete
           const allMatched = cards.filter(c => !c.isMatched).length === 2; // These 2 are about to be matched
           if (allMatched) {
             setIsComplete(true);
             setTimeout(onComplete, 500);
           }
         }, 500);
       } else {
         // No match - flip back
         setTimeout(() => {
           setCards(prev => prev.map(c => 
             newFlipped.includes(c.id) ? { ...c, isFlipped: false } : c
           ));
           setFlippedCards([]);
           setIsChecking(false);
         }, 1000);
       }
     }
   };
 
   return (
     <div className="space-y-6">
       {/* Game Grid */}
       <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto">
         {cards.map((card) => (
           <div
             key={card.id}
             onClick={() => handleCardClick(card.id)}
             className={`aspect-square rounded-xl cursor-pointer transition-all duration-300 transform perspective-1000 ${
               card.isFlipped || card.isMatched ? '' : 'hover:scale-105'
             }`}
             style={{ perspective: '1000px' }}
           >
             <div
               className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${
                 card.isFlipped || card.isMatched ? 'rotate-y-180' : ''
               }`}
               style={{
                 transformStyle: 'preserve-3d',
                 transform: card.isFlipped || card.isMatched ? 'rotateY(180deg)' : 'rotateY(0deg)',
               }}
             >
               {/* Card Back */}
               <div
                 className={`absolute inset-0 rounded-xl flex items-center justify-center backface-hidden ${
                   card.isMatched 
                     ? 'bg-primary/30 border-2 border-primary' 
                     : 'bg-gradient-to-br from-primary/40 to-primary/60 border-2 border-primary/30 shadow-lg shadow-primary/20'
                 }`}
                 style={{ backfaceVisibility: 'hidden' }}
               >
                 <span className="text-3xl">💌</span>
               </div>
               
               {/* Card Front */}
               <div
                 className={`absolute inset-0 rounded-xl flex items-center justify-center backface-hidden ${
                   card.isMatched 
                     ? 'bg-primary/20 border-2 border-primary animate-pulse' 
                     : 'bg-card border-2 border-primary/50'
                 }`}
                 style={{ 
                   backfaceVisibility: 'hidden',
                   transform: 'rotateY(180deg)',
                 }}
               >
                 <span className={`text-4xl ${card.isMatched ? 'animate-bounce' : ''}`}>
                   {card.emoji}
                 </span>
               </div>
             </div>
           </div>
         ))}
       </div>
       
       {/* Stats & Controls */}
       <div className="flex justify-center gap-4">
         <Button
           variant="outline"
           size="sm"
           onClick={initializeGame}
           className="gap-2"
         >
           <Shuffle className="w-4 h-4" />
           Restart
         </Button>
         <div className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-md">
           <span className="text-sm text-muted-foreground">Moves: {moves}</span>
         </div>
       </div>
       
       {/* Completion effect */}
       {isComplete && (
         <div className="text-center animate-fade-in">
           <span className="text-2xl">🎉 Perfect Match! 🎉</span>
         </div>
       )}
     </div>
   );
 };
 
 export default MemoryGame;