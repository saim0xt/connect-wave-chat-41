
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, createContext, useContext } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Create call context
interface CallContextType {
  isInCall: boolean;
  setIsInCall: (inCall: boolean) => void;
}

const CallContext = createContext<CallContextType>({
  isInCall: false,
  setIsInCall: () => {}
});

export const useCallContext = () => useContext(CallContext);

const App = () => {
  const [isInCall, setIsInCall] = useState(false);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <CallContext.Provider value={{ isInCall, setIsInCall }}>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </CallContext.Provider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
