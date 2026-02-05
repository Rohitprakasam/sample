 // Local storage utilities for the Love Portal
 
 const STORAGE_KEYS = {
   UNLOCKED: 'love_portal_unlocked',
   SHOWN_HINTS: 'love_portal_shown_hints',
   COMPLETED_DAYS: 'love_portal_completed_days',
   VALENTINE_ANSWER: 'love_portal_valentine_answer',
 };
 
 // The secret password - can be a date like "14-02-2024" or a special word
 export const SECRET_PASSWORD = "140224";
 
 // Hint messages that show on wrong password attempts
 export const ALL_HINTS = [
   "Not this… but close 💭",
   "You smiled that day, remember?",
   "Try again. I believe in you ❤️",
   "Time matters more than words…",
   "Think of when we first met 🌹",
   "Numbers tell our story…",
   "A date we'll never forget 💕",
   "The beginning of us ✨",
 ];
 
 export const isUnlocked = (): boolean => {
   return localStorage.getItem(STORAGE_KEYS.UNLOCKED) === 'true';
 };
 
 export const setUnlocked = (value: boolean): void => {
   localStorage.setItem(STORAGE_KEYS.UNLOCKED, value.toString());
 };
 
 export const getShownHints = (): string[] => {
   const hints = localStorage.getItem(STORAGE_KEYS.SHOWN_HINTS);
   return hints ? JSON.parse(hints) : [];
 };
 
 export const addShownHint = (hint: string): void => {
   const shown = getShownHints();
   if (!shown.includes(hint)) {
     shown.push(hint);
     localStorage.setItem(STORAGE_KEYS.SHOWN_HINTS, JSON.stringify(shown));
   }
 };
 
 export const getRandomUnshownHint = (): string => {
   const shown = getShownHints();
   const available = ALL_HINTS.filter(h => !shown.includes(h));
   
   if (available.length === 0) {
     // All hints shown, reset and pick random
     localStorage.removeItem(STORAGE_KEYS.SHOWN_HINTS);
     return ALL_HINTS[Math.floor(Math.random() * ALL_HINTS.length)];
   }
   
   const hint = available[Math.floor(Math.random() * available.length)];
   addShownHint(hint);
   return hint;
 };
 
 export const getCompletedDays = (): number[] => {
   const days = localStorage.getItem(STORAGE_KEYS.COMPLETED_DAYS);
   return days ? JSON.parse(days) : [];
 };
 
 export const completeDay = (day: number): void => {
   const completed = getCompletedDays();
   if (!completed.includes(day)) {
     completed.push(day);
     localStorage.setItem(STORAGE_KEYS.COMPLETED_DAYS, JSON.stringify(completed));
   }
 };
 
 export const isDayCompleted = (day: number): boolean => {
   return getCompletedDays().includes(day);
 };
 
 export const setValentineAnswer = (answer: 'yes' | 'pending'): void => {
   localStorage.setItem(STORAGE_KEYS.VALENTINE_ANSWER, answer);
 };
 
 export const getValentineAnswer = (): string | null => {
   return localStorage.getItem(STORAGE_KEYS.VALENTINE_ANSWER);
 };
 
 export const resetProgress = (): void => {
   Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
 };