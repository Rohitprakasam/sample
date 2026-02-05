 import { useState, useEffect, useCallback } from 'react';
 import { Button } from '@/components/ui/button';
 import { Shuffle, RotateCcw } from 'lucide-react';
 
 interface SlidingPuzzleProps {
   imageUrl: string;
   size?: number;
   onComplete: () => void;
 }
 
 const SlidingPuzzle = ({ imageUrl, size = 3, onComplete }: SlidingPuzzleProps) => {
   const [tiles, setTiles] = useState<number[]>([]);
   const [emptyIndex, setEmptyIndex] = useState(size * size - 1);
   const [isComplete, setIsComplete] = useState(false);
   const [moves, setMoves] = useState(0);
 
   const createSolvedPuzzle = useCallback(() => {
     return Array.from({ length: size * size }, (_, i) => i);
   }, [size]);
 
   const isSolvable = useCallback((arr: number[]): boolean => {
     let inversions = 0;
     const filtered = arr.filter(n => n !== size * size - 1);
     
     for (let i = 0; i < filtered.length; i++) {
       for (let j = i + 1; j < filtered.length; j++) {
         if (filtered[i] > filtered[j]) inversions++;
       }
     }
     
     if (size % 2 === 1) {
       return inversions % 2 === 0;
     } else {
       const emptyRow = Math.floor(arr.indexOf(size * size - 1) / size);
       return (inversions + emptyRow) % 2 === 1;
     }
   }, [size]);
 
   const shufflePuzzle = useCallback(() => {
     let shuffled: number[];
     do {
       shuffled = [...createSolvedPuzzle()].sort(() => Math.random() - 0.5);
     } while (!isSolvable(shuffled) || JSON.stringify(shuffled) === JSON.stringify(createSolvedPuzzle()));
     
     setTiles(shuffled);
     setEmptyIndex(shuffled.indexOf(size * size - 1));
     setIsComplete(false);
     setMoves(0);
   }, [createSolvedPuzzle, isSolvable, size]);
 
   useEffect(() => {
     shufflePuzzle();
   }, [shufflePuzzle]);
 
   const canMove = (index: number): boolean => {
     const emptyRow = Math.floor(emptyIndex / size);
     const emptyCol = emptyIndex % size;
     const tileRow = Math.floor(index / size);
     const tileCol = index % size;
     
     return (
       (Math.abs(emptyRow - tileRow) === 1 && emptyCol === tileCol) ||
       (Math.abs(emptyCol - tileCol) === 1 && emptyRow === tileRow)
     );
   };
 
   const moveTile = (index: number) => {
     if (!canMove(index) || isComplete) return;
     
     const newTiles = [...tiles];
     [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
     
     setTiles(newTiles);
     setEmptyIndex(index);
     setMoves(m => m + 1);
     
     // Check if solved
     const solved = createSolvedPuzzle();
     if (JSON.stringify(newTiles) === JSON.stringify(solved)) {
       setIsComplete(true);
       setTimeout(onComplete, 500);
     }
   };
 
   const tileSize = 100 / size;
 
   return (
     <div className="space-y-4">
       {/* Puzzle Grid */}
       <div 
         className="relative aspect-square w-full max-w-sm mx-auto rounded-lg overflow-hidden shadow-xl shadow-primary/20 border-2 border-primary/30"
         style={{ background: 'hsl(var(--card))' }}
       >
         {tiles.map((tile, index) => {
           const isEmptyTile = tile === size * size - 1;
           const originalRow = Math.floor(tile / size);
           const originalCol = tile % size;
           const currentRow = Math.floor(index / size);
           const currentCol = index % size;
           
           return (
             <div
               key={tile}
               onClick={() => moveTile(index)}
               className={`absolute transition-all duration-200 ease-out ${
                 isEmptyTile ? 'opacity-0' : 'cursor-pointer hover:brightness-110'
               } ${canMove(index) && !isEmptyTile ? 'ring-2 ring-primary/50' : ''}`}
               style={{
                 width: `${tileSize}%`,
                 height: `${tileSize}%`,
                 left: `${currentCol * tileSize}%`,
                 top: `${currentRow * tileSize}%`,
                 backgroundImage: `url(${imageUrl})`,
                 backgroundSize: `${size * 100}%`,
                 backgroundPosition: `${originalCol * (100 / (size - 1))}% ${originalRow * (100 / (size - 1))}%`,
               }}
             />
           );
         })}
         
         {/* Completion overlay */}
         {isComplete && (
           <div className="absolute inset-0 bg-primary/20 backdrop-blur-sm flex items-center justify-center animate-fade-in">
             <div className="text-4xl">🎉</div>
           </div>
         )}
       </div>
       
       {/* Controls */}
       <div className="flex justify-center gap-4">
         <Button
           variant="outline"
           size="sm"
           onClick={shufflePuzzle}
           className="gap-2"
         >
           <Shuffle className="w-4 h-4" />
           Shuffle
         </Button>
         <div className="flex items-center gap-2 px-3 py-1 bg-secondary rounded-md">
           <RotateCcw className="w-4 h-4 text-muted-foreground" />
           <span className="text-sm text-muted-foreground">Moves: {moves}</span>
         </div>
       </div>
     </div>
   );
 };
 
 export default SlidingPuzzle;