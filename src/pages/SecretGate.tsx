 import { useState } from 'react';
 import { useNavigate } from 'react-router-dom';
 import { Input } from '@/components/ui/input';
 import { Button } from '@/components/ui/button';
 import { Card } from '@/components/ui/card';
 import FloatingHearts from '@/components/FloatingHearts';
 import TypewriterText from '@/components/TypewriterText';
 import { SECRET_PASSWORD, getRandomUnshownHint, setUnlocked } from '@/lib/loveStorage';
 import { Heart, Lock } from 'lucide-react';
 
 const SecretGate = () => {
   const [password, setPassword] = useState('');
   const [hint, setHint] = useState<string | null>(null);
   const [isShaking, setIsShaking] = useState(false);
   const [isUnlocking, setIsUnlocking] = useState(false);
   const navigate = useNavigate();
 
   const handleSubmit = (e: React.FormEvent) => {
     e.preventDefault();
     
     if (password === SECRET_PASSWORD) {
       setIsUnlocking(true);
       setUnlocked(true);
       setTimeout(() => {
         navigate('/dashboard');
       }, 1500);
     } else {
       setIsShaking(true);
       setHint(getRandomUnshownHint());
       setTimeout(() => setIsShaking(false), 500);
     }
   };
 
   return (
     <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
       <FloatingHearts />
       
       {/* Background gradient orbs */}
       <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
       <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
       
       <Card 
         className={`relative z-10 w-full max-w-md p-8 bg-card/80 backdrop-blur-xl border-primary/20 shadow-2xl shadow-primary/10 transition-all duration-300 ${
           isShaking ? 'animate-shake' : ''
         } ${isUnlocking ? 'scale-110 opacity-0' : ''}`}
       >
         <div className="text-center space-y-6">
           {/* Lock/Heart Icon */}
           <div className="flex justify-center">
             <div className={`w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center transition-all duration-500 ${
               isUnlocking ? 'bg-primary scale-125' : ''
             }`}>
               {isUnlocking ? (
                 <Heart className="w-10 h-10 text-primary-foreground animate-pulse" fill="currentColor" />
               ) : (
                 <Lock className="w-10 h-10 text-primary" />
               )}
             </div>
           </div>
           
           {/* Title */}
           <div>
             <h1 className="text-2xl font-serif text-foreground mb-2">
               A Secret Awaits
             </h1>
             <p className="text-muted-foreground text-sm">
               Only one heart knows the answer...
             </p>
           </div>
           
           {/* Form */}
           <form onSubmit={handleSubmit} className="space-y-4">
             <div className="relative">
               <Input
                 type="text"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
                 placeholder="The day our story began…"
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
           
           {/* Hint message */}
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