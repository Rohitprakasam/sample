 import { useEffect, useState } from 'react';
 import { Dialog, DialogContent } from '@/components/ui/dialog';
 import { Button } from '@/components/ui/button';
 import { Heart, ArrowRight } from 'lucide-react';
 import { useNavigate } from 'react-router-dom';
 
 interface CompletionModalProps {
   isOpen: boolean;
   dayNumber: number;
   title: string;
   message: string;
   imageUrl?: string;
 }
 
 const CompletionModal = ({ isOpen, dayNumber, title, message, imageUrl }: CompletionModalProps) => {
   const navigate = useNavigate();
   const [showContent, setShowContent] = useState(false);
   
   useEffect(() => {
     if (isOpen) {
       setTimeout(() => setShowContent(true), 300);
     } else {
       setShowContent(false);
     }
   }, [isOpen]);
 
   return (
     <Dialog open={isOpen}>
       <DialogContent className="bg-card/95 backdrop-blur-xl border-primary/30 max-w-md p-0 overflow-hidden">
         {/* Decorative header */}
         <div className="bg-gradient-to-r from-primary/30 via-primary/50 to-primary/30 p-6 text-center">
           <div className="flex justify-center mb-3">
             <div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center animate-pulse">
               <Heart className="w-8 h-8 text-primary" fill="currentColor" />
             </div>
           </div>
           <h2 className="text-2xl font-serif text-foreground">{title}</h2>
           <p className="text-sm text-muted-foreground mt-1">Day {dayNumber} Complete 🎉</p>
         </div>
         
         {/* Content */}
         <div className={`p-6 space-y-4 transition-all duration-500 ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
           {imageUrl && (
             <div className="relative group">
               <img 
                 src={imageUrl} 
                 alt="Memory" 
                 className="w-full rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
             </div>
           )}
           
           <p className="text-center text-foreground leading-relaxed italic">
             "{message}"
           </p>
           
           <Button 
             onClick={() => navigate('/dashboard')}
             className="w-full gap-2 bg-primary hover:bg-primary/90"
           >
             Continue Journey <ArrowRight className="w-4 h-4" />
           </Button>
         </div>
         
         {/* Floating hearts decoration */}
         <div className="absolute -top-4 -left-4 text-4xl animate-bounce">💕</div>
         <div className="absolute -top-4 -right-4 text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>💕</div>
       </DialogContent>
     </Dialog>
   );
 };
 
 export default CompletionModal;