 import { useState, useEffect } from 'react';
 
 interface TypewriterTextProps {
   text: string;
   speed?: number;
   className?: string;
   onComplete?: () => void;
 }
 
 const TypewriterText = ({ text, speed = 50, className = '', onComplete }: TypewriterTextProps) => {
   const [displayedText, setDisplayedText] = useState('');
   const [currentIndex, setCurrentIndex] = useState(0);
 
   useEffect(() => {
     setDisplayedText('');
     setCurrentIndex(0);
   }, [text]);
 
   useEffect(() => {
     if (currentIndex < text.length) {
       const timeout = setTimeout(() => {
         setDisplayedText(prev => prev + text[currentIndex]);
         setCurrentIndex(prev => prev + 1);
       }, speed);
       return () => clearTimeout(timeout);
     } else if (onComplete && currentIndex === text.length && text.length > 0) {
       onComplete();
     }
   }, [currentIndex, text, speed, onComplete]);
 
   return (
     <span className={className}>
       {displayedText}
       <span className="animate-pulse">|</span>
     </span>
   );
 };
 
 export default TypewriterText;