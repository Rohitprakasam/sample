import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AudioProvider } from "@/components/AudioContext";
import SecretGate from "./pages/SecretGate";
import Dashboard from "./pages/Dashboard";
import DayOne from "./pages/DayOne";
import DayTwo from "./pages/DayTwo";
import DayThree from "./pages/DayThree";
import DayFour from "./pages/DayFour";
import DayFive from "./pages/DayFive";
import DaySix from "./pages/DaySix";
import DaySeven from "./pages/DaySeven";
import DayPage from "./pages/DayPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AudioProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<SecretGate />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/day/1" element={<DayOne />} />
            <Route path="/day/2" element={<DayTwo />} />
            <Route path="/day/3" element={<DayThree />} />
            <Route path="/day/4" element={<DayFour />} />
            <Route path="/day/5" element={<DayFive />} />
            <Route path="/day/6" element={<DaySix />} />
            <Route path="/day/7" element={<DaySeven />} />
            <Route path="/day/:dayNumber" element={<DayPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AudioProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
