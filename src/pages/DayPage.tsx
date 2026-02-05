 import { useEffect } from 'react';
 import { useNavigate, useParams } from 'react-router-dom';
 import { Button } from '@/components/ui/button';
 import { Card } from '@/components/ui/card';
 import FloatingHearts from '@/components/FloatingHearts';
 import { isUnlocked, isDayCompleted } from '@/lib/loveStorage';
 import { ArrowLeft, Lock, Construction } from 'lucide-react';
 
 const dayInfo: Record<number, { name: string; emoji: string; description: string }> = {
   2: { name: 'Propose Day', emoji: '💌', description: 'Memory flip game - Match the moments' },
   3: { name: 'Chocolate Day', emoji: '🍫', description: 'Match-the-pair game - Sweet connections' },
   4: { name: 'Teddy Day', emoji: '🧸', description: 'Find the hidden heart - Comfort awaits' },
   5: { name: 'Promise Day', emoji: '💍', description: 'Sequence puzzle - Order of our love' },
   6: { name: 'Hug Day', emoji: '🤗', description: 'Drag puzzle - Complete the embrace' },
   7: { name: "Valentine's Day", emoji: '❤️', description: 'The final question awaits...' },
 };
 
 const DayPage = () => {
   const navigate = useNavigate();
   const { dayNumber } = useParams();
   const day = parseInt(dayNumber || '0');
 
   useEffect(() => {
     if (!isUnlocked()) {
       navigate('/');
       return;
     }
     
     // Check if previous day is completed (except for day 1)
     if (day > 1 && !isDayCompleted(day - 1)) {
       navigate('/dashboard');
     }
   }, [navigate, day]);
 
   const info = dayInfo[day];
 
   if (!info) {
     navigate('/dashboard');
     return null;
   }
 
   return (
     <div className="min-h-screen bg-background relative overflow-hidden">
       <FloatingHearts />
       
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
           <span className="text-5xl">{info.emoji}</span>
           <h1 className="text-3xl font-serif text-foreground">{info.name}</h1>
           <p className="text-muted-foreground">{info.description}</p>
         </div>
         
         {/* Coming Soon Card */}
         <Card className="p-8 bg-card/80 backdrop-blur border-primary/20 text-center space-y-4">
           <div className="flex justify-center">
             <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
               <Construction className="w-10 h-10 text-primary" />
             </div>
           </div>
           
           <div className="space-y-2">
             <h2 className="text-xl font-medium text-foreground">Coming Soon</h2>
             <p className="text-muted-foreground">
               This special day's adventure is being crafted with love...
             </p>
           </div>
           
           <div className="pt-4">
             <p className="text-4xl">{info.emoji}</p>
           </div>
         </Card>
       </div>
     </div>
   );
 };
 
 export default DayPage;