 import { useEffect } from 'react';
 import { useNavigate, Link } from 'react-router-dom';
 import { Card } from '@/components/ui/card';
 import FloatingHearts from '@/components/FloatingHearts';
 import { isUnlocked, isDayCompleted } from '@/lib/loveStorage';
 import { Heart, Lock, Check, Sparkles } from 'lucide-react';
 
 const days = [
   { day: 1, name: 'Rose Day', emoji: '🌹', theme: 'First bloom of love' },
   { day: 2, name: 'Propose Day', emoji: '💌', theme: 'Words from the heart' },
   { day: 3, name: 'Chocolate Day', emoji: '🍫', theme: 'Sweet moments together' },
   { day: 4, name: 'Teddy Day', emoji: '🧸', theme: 'Comfort in your arms' },
   { day: 5, name: 'Promise Day', emoji: '💍', theme: 'Forever starts now' },
   { day: 6, name: 'Hug Day', emoji: '🤗', theme: 'Warmth of your embrace' },
   { day: 7, name: "Valentine's Day", emoji: '❤️', theme: 'The final question' },
 ];
 
 const Dashboard = () => {
   const navigate = useNavigate();
 
   useEffect(() => {
     if (!isUnlocked()) {
       navigate('/');
     }
   }, [navigate]);
 
   return (
     <div className="min-h-screen bg-background relative overflow-hidden">
       <FloatingHearts />
       
       {/* Background effects */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-96 bg-gradient-to-b from-primary/10 to-transparent" />
       
       <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
         {/* Header */}
         <div className="text-center mb-12 space-y-4">
           <div className="flex justify-center">
             <div className="relative">
               <Sparkles className="w-6 h-6 text-primary absolute -top-2 -left-4 animate-pulse" />
               <Heart className="w-16 h-16 text-primary" fill="currentColor" />
               <Sparkles className="w-6 h-6 text-primary absolute -top-2 -right-4 animate-pulse" />
             </div>
           </div>
           
           <h1 className="text-4xl font-serif text-foreground">
             7 Days of Love
           </h1>
           
           <Card className="inline-block px-6 py-3 bg-card/60 backdrop-blur border-primary/20">
             <p className="text-primary font-medium">
               ✨ Breaking News: Someone very special unlocked my heart ❤️
             </p>
           </Card>
         </div>
         
         {/* Timeline */}
         <div className="space-y-4">
           {days.map((dayInfo, index) => {
             const completed = isDayCompleted(dayInfo.day);
             const previousCompleted = index === 0 || isDayCompleted(days[index - 1].day);
             const isAccessible = previousCompleted;
             
             return (
               <Link
                 key={dayInfo.day}
                 to={isAccessible ? `/day/${dayInfo.day}` : '#'}
                 className={`block transition-all duration-300 ${!isAccessible ? 'cursor-not-allowed' : ''}`}
               >
                 <Card 
                   className={`p-5 transition-all duration-300 ${
                     completed 
                       ? 'bg-primary/20 border-primary/40 shadow-lg shadow-primary/10' 
                       : isAccessible
                         ? 'bg-card/80 border-primary/20 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:scale-[1.02]'
                         : 'bg-card/40 border-border/50 opacity-60'
                   } backdrop-blur`}
                 >
                   <div className="flex items-center gap-4">
                     {/* Status Icon */}
                     <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
                       completed 
                         ? 'bg-primary text-primary-foreground' 
                         : isAccessible
                           ? 'bg-secondary'
                           : 'bg-muted'
                     }`}>
                       {completed ? (
                         <Check className="w-6 h-6" />
                       ) : !isAccessible ? (
                         <Lock className="w-5 h-5 text-muted-foreground" />
                       ) : (
                         dayInfo.emoji
                       )}
                     </div>
                     
                     {/* Day Info */}
                     <div className="flex-1">
                       <div className="flex items-center gap-2">
                         <span className="text-sm text-muted-foreground">Day {dayInfo.day}</span>
                         {completed && <span className="text-xs text-primary">✓ Completed</span>}
                       </div>
                       <h3 className="text-lg font-medium text-foreground">{dayInfo.name}</h3>
                       <p className="text-sm text-muted-foreground">{dayInfo.theme}</p>
                     </div>
                     
                     {/* Emoji on right */}
                     <div className="text-3xl opacity-50">
                       {dayInfo.emoji}
                     </div>
                   </div>
                 </Card>
               </Link>
             );
           })}
         </div>
       </div>
     </div>
   );
 };
 
 export default Dashboard;