 import { useEffect, useState } from 'react';
 
 interface Heart {
   id: number;
   x: number;
   delay: number;
   duration: number;
   size: number;
 }
 
 const FloatingHearts = () => {
   const [hearts, setHearts] = useState<Heart[]>([]);
 
   useEffect(() => {
     const initialHearts: Heart[] = Array.from({ length: 15 }, (_, i) => ({
       id: i,
       x: Math.random() * 100,
       delay: Math.random() * 5,
       duration: 8 + Math.random() * 8,
       size: 12 + Math.random() * 20,
     }));
     setHearts(initialHearts);
   }, []);
 
   return (
     <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
       {hearts.map((heart) => (
         <div
           key={heart.id}
           className="absolute text-primary/30 animate-float"
           style={{
             left: `${heart.x}%`,
             bottom: '-50px',
             fontSize: `${heart.size}px`,
             animationDelay: `${heart.delay}s`,
             animationDuration: `${heart.duration}s`,
           }}
         >
           ❤️
         </div>
       ))}
       <style>{`
         @keyframes float {
           0% {
             transform: translateY(0) rotate(0deg);
             opacity: 0;
           }
           10% {
             opacity: 0.6;
           }
           90% {
             opacity: 0.6;
           }
           100% {
             transform: translateY(-100vh) rotate(360deg);
             opacity: 0;
           }
         }
         .animate-float {
           animation: float linear infinite;
         }
       `}</style>
     </div>
   );
 };
 
 export default FloatingHearts;